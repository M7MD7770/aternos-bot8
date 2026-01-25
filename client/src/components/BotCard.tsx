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
    <div className="relative overflow-hidden rounded-2xl border-2 border-border/50 bg-[#0a0c10] p-6 shadow-xl transition-all duration-300 hover:border-primary/50">
      {/* Background decoration */}
      <div className={cn(
        "absolute -right-8 -top-8 h-32 w-32 rounded-full blur-[80px] opacity-20 transition-colors duration-500",
        bot.isRunning ? "bg-green-500" : "bg-red-500"
      )} />

      {/* Action Buttons Overlay - HIGH Z-INDEX */}
      <div className="absolute top-4 right-4 z-50 flex items-center gap-2">
        <Button 
          variant="secondary" 
          size="icon" 
          className={cn(
            "h-10 w-10 rounded-xl border-2 border-border shadow-lg transition-all active:scale-95",
            showSettings ? "bg-primary text-primary-foreground border-primary" : "bg-card text-foreground"
          )}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setShowSettings(!showSettings);
          }}
          title="Bot Settings"
        >
          {showSettings ? <X className="h-5 w-5" /> : <Settings className="h-5 w-5" />}
        </Button>
        <Button 
          variant="destructive" 
          size="icon" 
          className="h-10 w-10 rounded-xl border-2 border-destructive/50 shadow-lg transition-all active:scale-95 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white"
          onClick={handleDelete}
          title="Delete Bot"
        >
          <Trash2 className="h-5 w-5" />
        </Button>
      </div>

      <div className="flex items-center gap-4 mb-6">
        <div className={cn(
          "flex h-14 w-14 items-center justify-center rounded-2xl border-2 transition-all duration-300",
          bot.isRunning 
            ? "bg-green-500/10 border-green-500/30 text-green-500 shadow-[0_0_20px_rgba(34,197,94,0.1)]" 
            : "bg-red-500/10 border-red-500/30 text-red-500 shadow-[0_0_20px_rgba(239,68,68,0.1)]"
        )}>
          <Box className="h-7 w-7" />
        </div>
        <div className="pr-20"> {/* Avoid overlap with absolute buttons */}
          <h3 className="font-display text-xl font-bold tracking-tight text-white">
            {bot.username}
          </h3>
          <p className="mt-1 flex items-center text-xs font-mono text-muted-foreground bg-secondary/30 px-2 py-0.5 rounded-md w-fit">
            <Server className="mr-1.5 h-3 w-3" />
            {bot.serverIp}
          </p>
        </div>
      </div>

      <div className="relative min-h-[160px]">
        {showSettings ? (
          <div className="space-y-4 rounded-xl bg-secondary/20 p-5 border-2 border-border/30 animate-in fade-in zoom-in-95 duration-200">
            <h4 className="text-xs font-bold uppercase tracking-widest text-primary mb-2 flex items-center gap-2">
              <Activity className="h-3 w-3" />
              Behavior Rules
            </h4>
            <div className="grid gap-3">
              {[
                { id: 'canJump', label: 'Auto Jump', color: 'bg-blue-500' },
                { id: 'canHit', label: 'Auto Attack', color: 'bg-orange-500' },
                { id: 'canLook', label: 'Natural Look', color: 'bg-purple-500' }
              ].map((setting) => (
                <div key={setting.id} className="flex items-center justify-between group p-2 rounded-lg hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={cn("h-1.5 w-1.5 rounded-full", setting.color)} />
                    <Label htmlFor={`${setting.id}-${bot.id}`} className="text-sm font-semibold cursor-pointer text-gray-200">
                      {setting.label}
                    </Label>
                  </div>
                  <Switch 
                    id={`${setting.id}-${bot.id}`} 
                    checked={bot[setting.id as keyof Bot] as boolean ?? false} 
                    onCheckedChange={(val) => handleSettingChange(setting.id as keyof Bot, val)}
                    className="data-[state=checked]:bg-primary"
                  />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-border/50 bg-white/5 p-3">
                <div className="flex items-center text-[10px] font-bold uppercase tracking-tighter text-muted-foreground mb-1">
                  <Activity className="mr-1 h-3 w-3" /> Status
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex h-2 w-2 relative">
                    <span className={cn("absolute inset-0 rounded-full opacity-75", bot.isRunning ? "animate-ping bg-green-500" : "bg-red-500")} />
                    <span className={cn("relative inline-flex h-2 w-2 rounded-full", bot.isRunning ? "bg-green-500" : "bg-red-500")} />
                  </div>
                  <span className={cn("text-sm font-bold", bot.isRunning ? "text-green-400" : "text-red-400")}>
                    {bot.isRunning ? "ONLINE" : "OFFLINE"}
                  </span>
                </div>
              </div>
              <div className="rounded-xl border border-border/50 bg-white/5 p-3">
                <div className="flex items-center text-[10px] font-bold uppercase tracking-tighter text-muted-foreground mb-1">
                  <Clock className="mr-1 h-3 w-3" /> Added
                </div>
                <span className="text-sm font-bold text-gray-200">
                  {bot.createdAt ? format(new Date(bot.createdAt), "MMM d") : "N/A"}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-border/30">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="h-7 border-2 border-border/50 bg-[#161b22] px-3 font-mono text-[10px] font-bold text-primary">
                  {bot.version || "v1.21"}
                </Badge>
                {bot.isRunning && (
                  <Badge className="h-7 bg-green-500/10 text-green-500 border-green-500/20 text-[10px] font-bold">
                    ACTIVE
                  </Badge>
                )}
              </div>

              <Button
                onClick={handleToggle}
                disabled={toggleBot.isPending}
                className={cn(
                  "h-11 min-w-[120px] rounded-xl font-bold tracking-tight transition-all active:scale-95",
                  bot.isRunning 
                    ? "bg-red-500/20 text-red-400 border-2 border-red-500/40 hover:bg-red-500 hover:text-white" 
                    : "bg-primary text-primary-foreground shadow-[0_4px_15px_rgba(var(--primary),0.3)] hover:shadow-[0_8px_25px_rgba(var(--primary),0.4)]"
                )}
              >
                {toggleBot.isPending ? (
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent" />
                ) : (
                  <div className="flex items-center gap-2">
                    <Power className="h-4 w-4" />
                    <span>{bot.isRunning ? "STOP BOT" : "START BOT"}</span>
                    <ChevronRight className="h-4 w-4 opacity-50" />
                  </div>
                )}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
