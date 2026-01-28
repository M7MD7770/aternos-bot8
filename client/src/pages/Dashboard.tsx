import { useBots } from "@/hooks/use-bots";
import { CreateBotDialog } from "@/components/CreateBotDialog";
import { BotCard } from "@/components/BotCard";
import { 
  LayoutGrid, 
  Server, 
  Zap, 
  Activity, 
  Box, 
  Shield,
  Cpu,
  Wifi,
  Clock,
  TrendingUp
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function Dashboard() {
  const { data: bots, isLoading, error } = useBots();

  const runningCount = bots?.filter(b => b.isRunning).length || 0;
  const totalCount = bots?.length || 0;
  const serversCount = bots ? new Set(bots.map(b => b.serverIp)).size : 0;
  
  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      <div className="absolute inset-0 hero-gradient pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none" />
      
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-[120px] pointer-events-none animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-[150px] pointer-events-none animate-float" style={{ animationDelay: '2s' }} />
      
      <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/80 backdrop-blur-xl" data-testid="header-main">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/50 blur-xl rounded-lg" />
              <div className="relative bg-gradient-to-br from-primary to-primary/50 p-2.5 rounded-xl border border-primary/30">
                <Zap className="w-5 h-5 text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-xl font-display font-bold tracking-tight">
                Bot<span className="text-primary glow-text">Manager</span>
              </h1>
              <p className="text-[10px] text-muted-foreground font-medium tracking-wider uppercase">Minecraft AFK System</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground">
              <div className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
              </div>
              <span className="font-medium">System Online</span>
            </div>
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/50 border border-white/5">
              <Clock className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="text-xs font-mono text-muted-foreground" data-testid="text-current-time">
                {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 md:py-12 relative">
        <div className="mb-12 animate-slide-up">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-4">
                <Shield className="w-3.5 h-3.5" />
                Keep-Alive Technology
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-3 leading-tight">
                Your Bot <span className="text-primary glow-text">Fleet</span>
              </h2>
              <p className="text-muted-foreground text-lg">
                Manage your automated Minecraft instances with advanced anti-AFK technology.
                Keep your servers active 24/7 with reliable keep-alive bots.
              </p>
            </div>
            <CreateBotDialog />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="stat-card card-hover opacity-0 animate-slide-up stagger-1" data-testid="stat-total-bots">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400 border border-blue-500/20">
                  <LayoutGrid className="w-5 h-5" />
                </div>
                <TrendingUp className="w-4 h-4 text-blue-400" />
              </div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Total Bots</p>
              <p className="text-3xl font-bold font-display">{totalCount}</p>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500/50 via-blue-400/30 to-transparent" />
            </div>
            
            <div className="stat-card card-hover opacity-0 animate-slide-up stagger-2" data-testid="stat-running-bots">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-green-500/10 rounded-xl text-green-400 border border-green-500/20">
                  <Activity className="w-5 h-5" />
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs text-green-400 font-medium">Live</span>
                </div>
              </div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Running Now</p>
              <p className="text-3xl font-bold font-display text-green-400">{runningCount}</p>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500/50 via-green-400/30 to-transparent" />
            </div>

            <div className="stat-card card-hover opacity-0 animate-slide-up stagger-3" data-testid="stat-servers">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-purple-500/10 rounded-xl text-purple-400 border border-purple-500/20">
                  <Server className="w-5 h-5" />
                </div>
                <Wifi className="w-4 h-4 text-purple-400" />
              </div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Active Servers</p>
              <p className="text-3xl font-bold font-display">{serversCount}</p>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500/50 via-purple-400/30 to-transparent" />
            </div>

            <div className="stat-card card-hover opacity-0 animate-slide-up stagger-4" data-testid="stat-uptime">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-orange-500/10 rounded-xl text-orange-400 border border-orange-500/20">
                  <Cpu className="w-5 h-5" />
                </div>
              </div>
              <p className="text-sm font-medium text-muted-foreground mb-1">System Status</p>
              <p className="text-3xl font-bold font-display text-orange-400">Active</p>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500/50 via-orange-400/30 to-transparent" />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <div className="flex items-center gap-3">
              <h3 className="text-xl font-semibold">Active Instances</h3>
              <span className={cn(
                "text-xs font-bold px-2.5 py-1 rounded-full border",
                totalCount > 0 
                  ? "bg-primary/10 text-primary border-primary/20" 
                  : "bg-secondary/50 text-muted-foreground border-white/5"
              )} data-testid="badge-instance-count">
                {totalCount} {totalCount === 1 ? 'Bot' : 'Bots'}
              </span>
            </div>
            {totalCount > 0 && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                {runningCount} active
              </div>
            )}
          </div>

          {error ? (
            <div className="rounded-2xl border border-destructive/20 bg-destructive/5 p-8 text-center" data-testid="error-message">
              <div className="mx-auto w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
                <Box className="w-8 h-8 text-destructive" />
              </div>
              <p className="text-destructive font-semibold text-lg mb-2">Failed to load bots</p>
              <p className="text-sm text-destructive/70">{error.message}</p>
            </div>
          ) : isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div 
                  key={i} 
                  className="h-[260px] rounded-2xl bg-card/30 animate-pulse border border-white/5"
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>
          ) : bots && bots.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {bots.map((bot, index) => (
                <div 
                  key={bot.id} 
                  className="opacity-0 animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <BotCard bot={bot} />
                </div>
              ))}
            </div>
          ) : (
            <div className="py-20 text-center rounded-3xl border border-dashed border-white/10 bg-gradient-to-br from-card/30 to-transparent" data-testid="empty-state">
              <div className="relative mx-auto w-20 h-20 mb-6">
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse" />
                <div className="relative w-full h-full rounded-full bg-secondary/50 flex items-center justify-center border border-white/10">
                  <Box className="w-10 h-10 text-muted-foreground" />
                </div>
              </div>
              <h3 className="text-2xl font-bold font-display mb-2">No bots configured</h3>
              <p className="text-muted-foreground max-w-md mx-auto mb-8">
                You haven't created any bots yet. Add your first bot to start keeping your Minecraft servers alive 24/7.
              </p>
              <CreateBotDialog />
            </div>
          )}
        </div>
      </main>

      <footer className="border-t border-white/5 mt-12 py-6 bg-card/20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-primary" />
              <span>Bot Manager - Minecraft AFK System</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                All systems operational
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
