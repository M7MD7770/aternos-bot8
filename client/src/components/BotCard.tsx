import { Bot, useDeleteBot, useToggleBot, useUpdateBotSettings } from "@/hooks/use-bots";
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
  ChevronRight
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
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

  const handleDelete = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (confirm("Are you sure you want to delete this bot?")) {
      deleteBot.mutate(bot.id, {
        onSuccess: () => {
          toast({ title: "Bot deleted", description: "The bot has been removed." });
        },
      });
    }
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

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card/40 p-5 transition-all duration-300 hover:border-primary/40 hover:bg-card/60">
      {/* Background decoration */}
      <div className={cn(
        "absolute -right-8 -top-8 h-32 w-32 rounded-full blur-[80px] opacity-10 transition-colors duration-500 pointer-events-none",
        bot.isRunning ? "bg-green-500" : "bg-red-500"
      )} />

      {/* Header section with icon and main buttons */}
      <div className="relative z-10 flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={cn(
            "flex h-12 w-12 items-center justify-center rounded-xl border transition-all duration-300",
            bot.isRunning 
              ? "bg-green-500/10 border-green-500/20 text-green-500" 
              : "bg-red-500/10 border-red-500/20 text-red-500"
          )}>
            <Box className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h3 className="font-display text-base font-bold leading-none tracking-tight">
              {bot.username}
            </h3>
            <div className="flex items-center text-[10px] font-mono text-muted-foreground bg-secondary/30 px-1.5 py-0.5 rounded border border-border/20">
              <Server className="mr-1 h-2.5 w-2.5" />
              {bot.serverIp}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-0.5">
          <Button 
            variant="ghost" 
            size="icon" 
            className={cn(
              "h-8 w-8 rounded-lg transition-all z-30 relative", 
              showSettings ? "bg-primary/20 text-primary hover:bg-primary/30" : "hover:bg-secondary"
            )}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setShowSettings(!showSettings);
            }}
          >
            {showSettings ? <X className="h-4 w-4" /> : <Settings className="h-4 w-4" />}
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8 rounded-lg text-destructive/70 hover:bg-destructive/10 hover:text-destructive z-30 relative"
            onClick={handleDelete}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="relative z-10 min-h-[140px] flex flex-col justify-between">
        {showSettings ? (
          <div className="space-y-2 animate-in fade-in zoom-in-95 duration-200">
            <div className="text-[10px] font-bold uppercase tracking-widest text-primary/70 mb-2 px-1">
              Behavior Settings
            </div>
            <div className="grid gap-1.5">
              {[
                { id: 'canJump', label: 'Auto Jump' },
                { id: 'canHit', label: 'Auto Attack' },
                { id: 'canLook', label: 'Natural Look' },
                { id: 'canWalk', label: 'Continuous Walk' }
              ].map((setting) => (
                <div key={setting.id} className="flex items-center justify-between p-2 rounded-lg bg-secondary/20 border border-border/20">
                  <Label htmlFor={`${setting.id}-${bot.id}`} className="text-xs font-medium cursor-pointer">
                    {setting.label}
                  </Label>
                  <Switch 
                    id={`${setting.id}-${bot.id}`} 
                    checked={bot[setting.id as keyof Bot] as boolean ?? false} 
                    onCheckedChange={(val) => {
                      console.log(`Toggling ${setting.id} to ${val}`);
                      handleSettingChange(setting.id as keyof Bot, val);
                    }}
                    className="scale-75 origin-right"
                  />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="rounded-xl border border-border/30 bg-white/5 p-2.5">
                <div className="flex items-center text-[9px] font-bold uppercase tracking-tight text-muted-foreground mb-1">
                  <Activity className="mr-1 h-2.5 w-2.5" /> Status
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="flex h-1.5 w-1.5 relative">
                    <span className={cn("absolute inset-0 rounded-full opacity-75", bot.isRunning ? "animate-ping bg-green-500" : "bg-red-500")} />
                    <span className={cn("relative inline-flex h-1.5 w-1.5 rounded-full", bot.isRunning ? "bg-green-500" : "bg-red-500")} />
                  </div>
                  <span className={cn("text-xs font-bold", bot.isRunning ? "text-green-500" : "text-red-500")}>
                    {bot.isRunning ? "ONLINE" : "OFFLINE"}
                  </span>
                </div>
              </div>
              <div className="rounded-xl border border-border/30 bg-white/5 p-2.5">
                <div className="flex items-center text-[9px] font-bold uppercase tracking-tight text-muted-foreground mb-1">
                  <Clock className="mr-1 h-2.5 w-2.5" /> Added
                </div>
                <span className="text-xs font-bold">
                  {bot.createdAt ? format(new Date(bot.createdAt), "MMM d, yyyy") : "N/A"}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-border/20">
              <Badge variant="outline" className="h-6 border-border/50 bg-secondary/30 px-2 font-mono text-[9px] font-bold text-muted-foreground">
                {bot.version || "v1.21"}
              </Badge>

              <Button
                onClick={handleToggle}
                disabled={toggleBot.isPending}
                size="sm"
                className={cn(
                  "h-9 min-w-[90px] rounded-lg font-bold transition-all active:scale-95",
                  bot.isRunning 
                    ? "bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500 hover:text-white" 
                    : "bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:shadow-primary/30"
                )}
              >
                {toggleBot.isPending ? (
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                ) : (
                  <div className="flex items-center gap-1.5">
                    <Power className="h-3.5 w-3.5" />
                    <span>{bot.isRunning ? "STOP" : "START"}</span>
                    <ChevronRight className="h-3.5 w-3.5 opacity-50" />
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
