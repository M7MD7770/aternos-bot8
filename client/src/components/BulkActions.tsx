import { Bot, useToggleBot } from "@/hooks/use-bots";
import { Play, Square, RefreshCw, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface BulkActionsProps {
  bots: Bot[];
}

export function BulkActions({ bots }: BulkActionsProps) {
  const { toast } = useToast();
  const toggleBot = useToggleBot();
  const [isStartingAll, setIsStartingAll] = useState(false);
  const [isStoppingAll, setIsStoppingAll] = useState(false);

  const runningBots = bots.filter(b => b.isRunning);
  const stoppedBots = bots.filter(b => !b.isRunning);

  const startAll = async () => {
    if (stoppedBots.length === 0) {
      toast({ title: "All bots are already running", variant: "default" });
      return;
    }
    
    setIsStartingAll(true);
    let started = 0;
    
    for (const bot of stoppedBots) {
      try {
        await toggleBot.mutateAsync({ id: bot.id, isRunning: true });
        started++;
      } catch (e) {
        console.error(`Failed to start bot ${bot.id}`);
      }
    }
    
    setIsStartingAll(false);
    toast({ 
      title: `Started ${started} bots`, 
      description: "All bots are now connecting to their servers" 
    });
  };

  const stopAll = async () => {
    if (runningBots.length === 0) {
      toast({ title: "All bots are already stopped", variant: "default" });
      return;
    }
    
    setIsStoppingAll(true);
    let stopped = 0;
    
    for (const bot of runningBots) {
      try {
        await toggleBot.mutateAsync({ id: bot.id, isRunning: false });
        stopped++;
      } catch (e) {
        console.error(`Failed to stop bot ${bot.id}`);
      }
    }
    
    setIsStoppingAll(false);
    toast({ 
      title: `Stopped ${stopped} bots`, 
      description: "All bots have been disconnected",
      variant: "destructive"
    });
  };

  if (bots.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 p-3 rounded-xl bg-secondary/30 border border-white/5">
      <div className="flex items-center gap-2 mr-2">
        <Zap className="w-4 h-4 text-primary" />
        <span className="text-sm font-semibold">Quick Actions</span>
      </div>
      
      <Button
        size="sm"
        variant="outline"
        onClick={startAll}
        disabled={isStartingAll || stoppedBots.length === 0}
        className={cn(
          "h-8 rounded-lg gap-2",
          stoppedBots.length > 0 && "border-green-500/30 text-green-400 hover:bg-green-500/10"
        )}
        data-testid="button-start-all"
      >
        {isStartingAll ? (
          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
        ) : (
          <Play className="w-3.5 h-3.5" />
        )}
        Start All ({stoppedBots.length})
      </Button>
      
      <Button
        size="sm"
        variant="outline"
        onClick={stopAll}
        disabled={isStoppingAll || runningBots.length === 0}
        className={cn(
          "h-8 rounded-lg gap-2",
          runningBots.length > 0 && "border-red-500/30 text-red-400 hover:bg-red-500/10"
        )}
        data-testid="button-stop-all"
      >
        {isStoppingAll ? (
          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
        ) : (
          <Square className="w-3.5 h-3.5" />
        )}
        Stop All ({runningBots.length})
      </Button>
    </div>
  );
}
