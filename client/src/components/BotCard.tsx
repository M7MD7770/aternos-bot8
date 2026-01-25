import { Bot, useDeleteBot, useToggleBot, useUpdateBotSettings } from "@/hooks/use-bots";
import { format } from "date-fns";
import { 
  Server, 
  Power, 
  Trash2, 
  Clock, 
  Box, 
  MoreVertical,
  Activity,
  Settings,
  ChevronUp,
  ChevronDown
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

interface BotCardProps {
  bot: Bot;
}

export function BotCard({ bot }: BotCardProps) {
  const { toast } = useToast();
  const deleteBot = useDeleteBot();
  const toggleBot = useToggleBot();
  const updateSettings = useUpdateBotSettings();
  const [showSettings, setShowSettings] = useState(false);

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this bot?")) {
      deleteBot.mutate(bot.id, {
        onSuccess: () => {
          toast({ title: "Bot deleted", description: "The bot has been removed." });
        },
      });
    }
  };

  const handleToggle = () => {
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

  return (
    <div className="group relative overflow-hidden rounded-2xl glass-card p-6 transition-all duration-300 hover:-translate-y-1">
      {/* Background decoration */}
      <div className={cn(
        "absolute -right-12 -top-12 h-32 w-32 rounded-full blur-3xl transition-colors duration-500 opacity-20",
        bot.isRunning ? "bg-green-500" : "bg-red-500"
      )} />

      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div className={cn(
            "flex h-12 w-12 items-center justify-center rounded-xl border transition-colors duration-300",
            bot.isRunning 
              ? "bg-green-500/10 border-green-500/20 text-green-500" 
              : "bg-red-500/10 border-red-500/20 text-red-500"
          )}>
            <Box className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-display text-lg font-bold leading-none tracking-tight">
              {bot.username}
            </h3>
            <p className="mt-1 flex items-center text-sm text-muted-foreground font-mono">
              <Server className="mr-1.5 h-3.5 w-3.5" />
              {bot.serverIp}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-1">
          <Button 
            variant="outline" 
            size="icon" 
            className={cn(
              "h-8 w-8 transition-all hover:bg-secondary border-border/50", 
              showSettings ? "bg-secondary text-foreground" : "text-muted-foreground"
            )}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setShowSettings(!showSettings);
            }}
            title="Bot Settings"
            data-testid="button-bot-settings"
          >
            <Settings className="h-4 w-4" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="outline" 
                size="icon" 
                className="h-8 w-8 text-muted-foreground hover:bg-secondary border-border/50"
                data-testid="button-bot-actions"
                onClick={(e) => e.stopPropagation()}
              >
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40 rounded-xl">
              <DropdownMenuItem onClick={handleDelete} className="text-destructive focus:text-destructive cursor-pointer">
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {showSettings && (
        <div className="mt-4 space-y-3 rounded-xl bg-secondary/30 p-4 border border-border/50 animate-in slide-in-from-top-2 duration-200">
          <div className="flex items-center justify-between">
            <Label htmlFor={`jump-${bot.id}`} className="text-xs font-medium cursor-pointer">Jumping</Label>
            <Switch 
              id={`jump-${bot.id}`} 
              checked={bot.canJump ?? false} 
              onCheckedChange={(val) => handleSettingChange('canJump', val)}
            />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor={`hit-${bot.id}`} className="text-xs font-medium cursor-pointer">Hitting</Label>
            <Switch 
              id={`hit-${bot.id}`} 
              checked={bot.canHit ?? false} 
              onCheckedChange={(val) => handleSettingChange('canHit', val)}
            />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor={`look-${bot.id}`} className="text-xs font-medium cursor-pointer">Looking Around</Label>
            <Switch 
              id={`look-${bot.id}`} 
              checked={bot.canLook ?? false} 
              onCheckedChange={(val) => handleSettingChange('canLook', val)}
            />
          </div>
        </div>
      )}

      <div className="mt-6 flex items-center justify-between">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center text-xs font-medium text-muted-foreground">
            <Activity className="mr-1.5 h-3.5 w-3.5" />
            Status
          </div>
          <div className="flex items-center gap-2">
            <div className="status-dot">
              <span className={cn(bot.isRunning ? "bg-green-500" : "bg-red-500")} />
              <span className={cn(bot.isRunning ? "bg-green-500" : "bg-red-500")} />
            </div>
            <span className={cn(
              "text-sm font-semibold",
              bot.isRunning ? "text-green-500" : "text-red-500"
            )}>
              {bot.isRunning ? "Online" : "Offline"}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-1.5 items-end">
          <div className="flex items-center text-xs font-medium text-muted-foreground">
            <Clock className="mr-1.5 h-3.5 w-3.5" />
            Added
          </div>
          <span className="text-sm font-medium">
            {bot.createdAt ? format(new Date(bot.createdAt), "MMM d, yyyy") : "N/A"}
          </span>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-border/50 pt-4">
        <Badge variant="outline" className="rounded-md border-border/50 bg-secondary/30 px-2 py-1 font-mono text-xs">
          v{bot.version || "latest"}
        </Badge>

        <Button
          onClick={handleToggle}
          disabled={toggleBot.isPending}
          variant={bot.isRunning ? "destructive" : "default"}
          size="sm"
          className={cn(
            "min-w-[100px] rounded-lg transition-all",
            bot.isRunning 
              ? "bg-red-500/10 text-red-500 hover:bg-red-500/20 border border-red-500/20 shadow-none" 
              : "bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:shadow-primary/30"
          )}
        >
          {toggleBot.isPending ? (
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
          ) : (
            <>
              <Power className="mr-2 h-3.5 w-3.5" />
              {bot.isRunning ? "Stop" : "Start"}
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
