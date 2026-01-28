import { Bot, useDeleteBot, useToggleBot, useUpdateBotSettings, useCreateBot } from "@/hooks/use-bots";
import { format } from "date-fns";
import { 
  Server, 
  Power, 
  Trash2, 
  Clock, 
  Box, 
  Activity,
  Settings,
  X,
  Zap,
  Eye,
  Footprints,
  Sword,
  Copy,
  MoreVertical,
  Timer,
  Wifi,
  WifiOff
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface BotCardProps {
  bot: Bot;
}

export function BotCard({ bot }: BotCardProps) {
  const { toast } = useToast();
  const deleteBot = useDeleteBot();
  const toggleBot = useToggleBot();
  const updateSettings = useUpdateBotSettings();
  const createBot = useCreateBot();
  const [showSettings, setShowSettings] = useState(false);
  const [connectionTime, setConnectionTime] = useState("00:00:00");
  const [startTime] = useState(() => bot.isRunning ? new Date() : null);

  useEffect(() => {
    if (!bot.isRunning) {
      setConnectionTime("00:00:00");
      return;
    }

    const start = startTime || new Date();
    const updateTimer = () => {
      const now = new Date();
      const diff = Math.floor((now.getTime() - start.getTime()) / 1000);
      const hours = Math.floor(diff / 3600);
      const minutes = Math.floor((diff % 3600) / 60);
      const seconds = diff % 60;
      setConnectionTime(
        `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
      );
    };

    updateTimer();
    const timer = setInterval(updateTimer, 1000);
    return () => clearInterval(timer);
  }, [bot.isRunning, startTime]);

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this bot?")) {
      deleteBot.mutate(bot.id, {
        onSuccess: () => {
          toast({ title: "Bot deleted", description: "The bot has been removed." });
        },
      });
    }
  };

  const handleDuplicate = () => {
    createBot.mutate({
      serverIp: bot.serverIp,
      username: `${bot.username}_copy`,
      version: bot.version || undefined,
      canJump: bot.canJump ?? true,
      canHit: bot.canHit ?? true,
      canLook: bot.canLook ?? true,
      canWalk: bot.canWalk ?? false,
    }, {
      onSuccess: () => {
        toast({ title: "Bot duplicated", description: "A copy of the bot has been created." });
      },
    });
  };

  const handleToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const newState = !bot.isRunning;
    toggleBot.mutate({ id: bot.id, isRunning: newState }, {
      onSuccess: () => {
        toast({
          title: newState ? "Bot Started" : "Bot Stopped",
          description: newState ? "Connecting to server..." : "Disconnected from server.",
          variant: newState ? "default" : "destructive",
        });
      },
    });
  };

  const handleSettingChange = (setting: keyof Bot, value: boolean) => {
    updateSettings.mutate({ id: bot.id, settings: { [setting]: value } });
  };

  const settingsConfig = [
    { id: 'canJump', label: 'Auto Jump', icon: Zap, description: 'Jump periodically' },
    { id: 'canHit', label: 'Auto Attack', icon: Sword, description: 'Swing arm periodically' },
    { id: 'canLook', label: 'Look Around', icon: Eye, description: 'Random head movement' },
    { id: 'canWalk', label: 'Walk Forward', icon: Footprints, description: 'Continuous movement' }
  ];

  return (
    <div 
      className={cn(
        "group relative overflow-hidden rounded-2xl border bg-gradient-to-br p-5 transition-all duration-500 card-hover",
        bot.isRunning 
          ? "border-green-500/30 from-green-500/5 via-card to-card hover:border-green-500/50 hover:shadow-green-500/10 hover:shadow-xl" 
          : "border-white/10 from-card/80 to-card hover:border-primary/30 hover:shadow-primary/10 hover:shadow-xl"
      )}
      data-testid={`card-bot-${bot.id}`}
    >
      <div className={cn(
        "absolute -right-10 -top-10 h-40 w-40 rounded-full blur-[100px] opacity-20 transition-all duration-700 pointer-events-none",
        bot.isRunning ? "bg-green-500" : "bg-primary/50"
      )} />
      
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className="relative z-10 flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={cn(
            "relative flex h-14 w-14 items-center justify-center rounded-xl border transition-all duration-500",
            bot.isRunning 
              ? "bg-gradient-to-br from-green-500/20 to-green-500/5 border-green-500/30 text-green-400" 
              : "bg-gradient-to-br from-red-500/10 to-transparent border-red-500/20 text-red-400"
          )}>
            {bot.isRunning && (
              <div className="absolute inset-0 rounded-xl bg-green-500/10 animate-pulse" />
            )}
            {bot.isRunning ? (
              <Wifi className="h-7 w-7 relative z-10" />
            ) : (
              <WifiOff className="h-7 w-7 relative z-10" />
            )}
          </div>
          <div className="space-y-1.5">
            <h3 className="font-display text-lg font-bold leading-none tracking-tight" data-testid={`text-bot-username-${bot.id}`}>
              {bot.username}
            </h3>
            <div className="flex items-center text-[11px] font-mono text-muted-foreground bg-secondary/50 px-2 py-1 rounded-lg border border-white/5">
              <Server className="mr-1.5 h-3 w-3" />
              {bot.serverIp}
            </div>
          </div>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-9 w-9 rounded-xl"
              data-testid={`button-menu-${bot.id}`}
            >
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem onClick={() => setShowSettings(!showSettings)}>
              <Settings className="mr-2 h-4 w-4" />
              {showSettings ? "Hide Settings" : "Settings"}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleDuplicate}>
              <Copy className="mr-2 h-4 w-4" />
              Duplicate Bot
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleDelete} className="text-destructive focus:text-destructive">
              <Trash2 className="mr-2 h-4 w-4" />
              Delete Bot
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="relative z-10 min-h-[160px] flex flex-col justify-between">
        {showSettings ? (
          <div className="space-y-2 animate-fade-in">
            <div className="flex items-center justify-between mb-3">
              <div className="text-[10px] font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                <Settings className="w-3 h-3" />
                Behavior Settings
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={() => setShowSettings(false)}
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
            <div className="grid gap-2">
              {settingsConfig.map((setting) => (
                <div 
                  key={setting.id} 
                  className={cn(
                    "flex items-center justify-between p-3 rounded-xl border transition-all",
                    bot[setting.id as keyof Bot] 
                      ? "bg-primary/5 border-primary/20" 
                      : "bg-secondary/30 border-white/5"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "p-1.5 rounded-lg",
                      bot[setting.id as keyof Bot] 
                        ? "bg-primary/10 text-primary" 
                        : "bg-secondary/50 text-muted-foreground"
                    )}>
                      <setting.icon className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <Label htmlFor={`${setting.id}-${bot.id}`} className="text-xs font-semibold cursor-pointer block">
                        {setting.label}
                      </Label>
                      <span className="text-[10px] text-muted-foreground">{setting.description}</span>
                    </div>
                  </div>
                  <Switch 
                    id={`${setting.id}-${bot.id}`} 
                    checked={bot[setting.id as keyof Bot] as boolean ?? false} 
                    onCheckedChange={(val) => handleSettingChange(setting.id as keyof Bot, val)}
                    data-testid={`switch-${setting.id}-${bot.id}`}
                  />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3 mb-5">
              <div className="rounded-xl border border-white/5 bg-secondary/20 p-3">
                <div className="flex items-center text-[10px] font-bold uppercase tracking-tight text-muted-foreground mb-2">
                  <Activity className="mr-1.5 h-3 w-3" /> Status
                </div>
                <div className="flex items-center gap-2">
                  <div className="relative flex h-2 w-2">
                    <span className={cn(
                      "absolute inset-0 rounded-full opacity-75",
                      bot.isRunning ? "animate-ping bg-green-500" : "bg-red-500"
                    )} />
                    <span className={cn(
                      "relative inline-flex h-2 w-2 rounded-full",
                      bot.isRunning ? "bg-green-500" : "bg-red-500"
                    )} />
                  </div>
                  <span className={cn(
                    "text-sm font-bold",
                    bot.isRunning ? "text-green-400" : "text-red-400"
                  )} data-testid={`text-status-${bot.id}`}>
                    {bot.isRunning ? "ONLINE" : "OFFLINE"}
                  </span>
                </div>
              </div>
              <div className="rounded-xl border border-white/5 bg-secondary/20 p-3">
                <div className="flex items-center text-[10px] font-bold uppercase tracking-tight text-muted-foreground mb-2">
                  <Timer className="mr-1.5 h-3 w-3" /> Uptime
                </div>
                <span className={cn(
                  "text-sm font-bold font-mono",
                  bot.isRunning ? "text-green-400" : "text-muted-foreground"
                )} data-testid={`text-uptime-${bot.id}`}>
                  {connectionTime}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {bot.canJump && (
                <Badge variant="outline" className="text-[9px] h-5 bg-yellow-500/10 border-yellow-500/20 text-yellow-400">
                  <Zap className="w-2.5 h-2.5 mr-1" />Jump
                </Badge>
              )}
              {bot.canHit && (
                <Badge variant="outline" className="text-[9px] h-5 bg-red-500/10 border-red-500/20 text-red-400">
                  <Sword className="w-2.5 h-2.5 mr-1" />Attack
                </Badge>
              )}
              {bot.canLook && (
                <Badge variant="outline" className="text-[9px] h-5 bg-blue-500/10 border-blue-500/20 text-blue-400">
                  <Eye className="w-2.5 h-2.5 mr-1" />Look
                </Badge>
              )}
              {bot.canWalk && (
                <Badge variant="outline" className="text-[9px] h-5 bg-purple-500/10 border-purple-500/20 text-purple-400">
                  <Footprints className="w-2.5 h-2.5 mr-1" />Walk
                </Badge>
              )}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/5">
              <Badge 
                variant="outline" 
                className="h-7 border-white/10 bg-secondary/30 px-2.5 font-mono text-[10px] font-bold text-muted-foreground"
                data-testid={`badge-version-${bot.id}`}
              >
                MC {bot.version || "1.21"}
              </Badge>

              <Button
                onClick={handleToggle}
                disabled={toggleBot.isPending}
                className={cn(
                  "h-10 min-w-[100px] rounded-xl font-bold transition-all btn-glow",
                  bot.isRunning 
                    ? "bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500 hover:text-white hover:border-red-500" 
                    : "bg-gradient-to-r from-primary to-primary/80 text-white shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40"
                )}
                data-testid={`button-toggle-${bot.id}`}
              >
                {toggleBot.isPending ? (
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                ) : (
                  <div className="flex items-center gap-2">
                    <Power className="h-4 w-4" />
                    <span>{bot.isRunning ? "STOP" : "START"}</span>
                  </div>
                )}
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
