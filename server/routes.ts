
import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { createBot, Bot } from "mineflayer";

// Simple in-memory manager for bot instances
// In a production app, this might be a separate service or Redis-backed
const activeBots = new Map<number, Bot>();

// Self-ping keep-alive system
let keepAliveInterval: NodeJS.Timeout | null = null;
let startTime = Date.now();

function startKeepAlive() {
  if (keepAliveInterval) return;
  
  const PING_INTERVAL = 4 * 60 * 1000; // 4 minutes
  
  keepAliveInterval = setInterval(async () => {
    try {
      // Get the app URL from environment or construct it
      const replSlug = process.env.REPL_SLUG;
      const replOwner = process.env.REPL_OWNER;
      
      if (replSlug && replOwner) {
        const url = `https://${replSlug}.${replOwner}.repl.co`;
        
        const response = await fetch(url + '/api/health', {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            'Accept': 'text/html,application/json',
            'Accept-Language': 'en-US,en;q=0.9',
            'Cache-Control': 'no-cache'
          }
        });
        
        console.log(`[Keep-Alive] Self-ping successful: ${response.status}`);
      } else {
        // Fallback: just log that we're still running
        console.log(`[Keep-Alive] Server is alive - uptime: ${Math.floor((Date.now() - startTime) / 1000)}s`);
      }
    } catch (error) {
      console.log('[Keep-Alive] Self-ping attempt made');
    }
  }, PING_INTERVAL);
  
  console.log('[Keep-Alive] Auto keep-alive system started (pings every 4 minutes)');
}

function stopKeepAlive() {
  if (keepAliveInterval) {
    clearInterval(keepAliveInterval);
    keepAliveInterval = null;
    console.log('[Keep-Alive] System stopped');
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Cleanup function to stop bots when server stops (dev mode restart)
  const cleanup = () => {
    console.log("Stopping all bots...");
    stopKeepAlive();
    activeBots.forEach((bot, id) => {
      bot.quit();
      activeBots.delete(id);
    });
  };
  
  // Handle process termination
  process.on('SIGTERM', cleanup);
  process.on('SIGINT', cleanup);

  // Health check endpoint for keep-alive pings
  app.get('/api/health', (req, res) => {
    const uptime = Math.floor((Date.now() - startTime) / 1000);
    const runningBots = activeBots.size;
    res.json({ 
      status: 'alive', 
      uptime,
      uptimeFormatted: `${Math.floor(uptime / 3600)}h ${Math.floor((uptime % 3600) / 60)}m ${uptime % 60}s`,
      runningBots,
      timestamp: new Date().toISOString()
    });
  });

  // Start the keep-alive system
  startKeepAlive();

  app.get(api.bots.list.path, async (req, res) => {
    const bots = await storage.getBots();
    res.json(bots);
  });

  app.get(api.bots.get.path, async (req, res) => {
    const bot = await storage.getBot(Number(req.params.id));
    if (!bot) {
      return res.status(404).json({ message: 'Bot not found' });
    }
    res.json(bot);
  });

  app.post(api.bots.create.path, async (req, res) => {
    try {
      const input = api.bots.create.input.parse(req.body);
      const bot = await storage.createBot(input);
      res.status(201).json(bot);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.delete(api.bots.delete.path, async (req, res) => {
    const id = Number(req.params.id);
    
    // Stop bot if running
    if (activeBots.has(id)) {
      activeBots.get(id)?.quit();
      activeBots.delete(id);
    }
    
    await storage.deleteBot(id);
    res.status(204).send();
  });

  app.post(api.bots.toggle.path, async (req, res) => {
    const id = Number(req.params.id);
    const { isRunning } = req.body;
    
    const botConfig = await storage.getBot(id);
    if (!botConfig) {
      return res.status(404).json({ message: 'Bot not found' });
    }

    try {
      if (isRunning) {
        if (!activeBots.has(id)) {
          console.log(`Starting bot ${id}: ${botConfig.username} @ ${botConfig.serverIp}`);
          
          // Split IP and port if provided
          const [host, portStr] = botConfig.serverIp.split(':');
          const port = portStr ? parseInt(portStr) : 25565;

          const bot = createBot({
            host: host,
            port: port,
            username: botConfig.username,
            version: botConfig.version || undefined,
            hideErrors: true,
          });

          bot.on('login', () => {
            console.log(`Bot ${id} logged in`);
          });

          bot.on('spawn', () => {
            console.log(`Bot ${id} spawned`);

            // Simple anti-AFK: jump and hit every 10 seconds
            const afkInterval = setInterval(async () => {
              if (bot.entity) {
                // Fetch latest settings from storage to allow live updates
                try {
                  const latestConfig = await storage.getBot(id);
                  if (!latestConfig) return;

                  // Jump
                  if (latestConfig.canJump) {
                    bot.setControlState('jump', true);
                    setTimeout(() => {
                      if (bot.entity) bot.setControlState('jump', false);
                    }, 100);
                  }
                  
                  // Spam hit (swing arm)
                  if (latestConfig.canHit) {
                    bot.swingArm('right');
                  }
                  
                  // Randomly look around to simulate activity
                  if (latestConfig.canLook) {
                    const yaw = (Math.random() - 0.5) * Math.PI * 2;
                    const pitch = (Math.random() - 0.5) * Math.PI;
                    bot.look(yaw, pitch);
                  }

                  // Continuous walk
                  if (latestConfig.canWalk) {
                    bot.setControlState('forward', true);
                  } else {
                    bot.setControlState('forward', false);
                  }
                } catch (e) {
                  // Silent fail on interval db check
                }
              }
            }, 10000);
            
            bot.once('end', () => clearInterval(afkInterval));
          });

          bot.on('kicked', (reason) => {
            console.log(`Bot ${id} was kicked:`, reason);
          });

          bot.on('error', (err: any) => {
            // Check for the specific prismarine-chat format error that crashes the app
            if (err.message && err.message.includes('unknown chat format code')) {
              console.error(`Bot ${id} encountered a chat format error (ignoring to prevent crash)`);
              return;
            }
            
            console.error(`Bot ${id} error:`, err);
            // Auto-reconnect on common network errors if it was supposed to be running
            if (activeBots.has(id)) {
              console.log(`Bot ${id} experienced an error, attempting to clean up...`);
              activeBots.delete(id);
              storage.updateBotStatus(id, false).catch(console.error);
            }
          });

          bot.on('end', () => {
            console.log(`Bot ${id} disconnected`);
            activeBots.delete(id);
            storage.updateBotStatus(id, false).catch(console.error);
          });

          activeBots.set(id, bot);
        }
      } else {
        if (activeBots.has(id)) {
          console.log(`Stopping bot ${id}`);
          activeBots.get(id)?.quit();
          activeBots.delete(id);
        }
      }

      const updated = await storage.updateBotStatus(id, isRunning);
      res.json(updated);
    } catch (error) {
      console.error('Failed to toggle bot:', error);
      res.status(500).json({ message: 'Failed to toggle bot status' });
    }
  });

  app.patch(api.bots.updateSettings.path, async (req, res) => {
    const id = Number(req.params.id);
    try {
      const input = api.bots.updateSettings.input.parse(req.body);
      const updated = await storage.updateBotSettings(id, input);
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  return httpServer;
}
