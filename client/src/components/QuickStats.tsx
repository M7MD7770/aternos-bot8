import { Bot } from "@/hooks/use-bots";
import { Activity, Server, Zap, Clock, Wifi, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuickStatsProps {
  bots: Bot[];
}

export function QuickStats({ bots }: QuickStatsProps) {
  const runningBots = bots.filter(b => b.isRunning);
  const uniqueServers = new Set(bots.map(b => b.serverIp)).size;
  const totalUptime = runningBots.length > 0 ? "Active" : "Idle";
  
  const jumpingBots = bots.filter(b => b.canJump).length;
  const attackingBots = bots.filter(b => b.canHit).length;

  const stats = [
    {
      label: "Online",
      value: runningBots.length,
      total: bots.length,
      icon: Activity,
      color: "text-green-400",
      bgColor: "bg-green-500/10",
      borderColor: "border-green-500/20",
    },
    {
      label: "Servers",
      value: uniqueServers,
      icon: Server,
      color: "text-purple-400",
      bgColor: "bg-purple-500/10",
      borderColor: "border-purple-500/20",
    },
    {
      label: "Jumping",
      value: jumpingBots,
      icon: Zap,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10",
      borderColor: "border-yellow-500/20",
    },
    {
      label: "Attacking",
      value: attackingBots,
      icon: Shield,
      color: "text-red-400",
      bgColor: "bg-red-500/10",
      borderColor: "border-red-500/20",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className={cn(
            "relative overflow-hidden rounded-xl border p-4 transition-all duration-300 hover:scale-[1.02]",
            stat.borderColor,
            stat.bgColor
          )}
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <div className="flex items-center justify-between mb-2">
            <stat.icon className={cn("w-5 h-5", stat.color)} />
            {stat.total !== undefined && (
              <span className="text-[10px] text-muted-foreground">
                /{stat.total}
              </span>
            )}
          </div>
          <div className={cn("text-2xl font-bold font-display", stat.color)}>
            {stat.value}
          </div>
          <div className="text-xs text-muted-foreground font-medium">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}
