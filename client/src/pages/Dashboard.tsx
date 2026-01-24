import { useBots } from "@/hooks/use-bots";
import { CreateBotDialog } from "@/components/CreateBotDialog";
import { BotCard } from "@/components/BotCard";
import { LayoutGrid, Server, Zap, Activity, Box } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Dashboard() {
  const { data: bots, isLoading, error } = useBots();

  const runningCount = bots?.filter(b => b.isRunning).length || 0;
  const totalCount = bots?.length || 0;
  
  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-[#0a0f1e] to-black text-foreground">
      {/* Navbar / Header */}
      <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/60 backdrop-blur-xl">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg border border-primary/20">
              <Zap className="w-5 h-5 text-primary" />
            </div>
            <h1 className="text-xl font-display font-bold tracking-tight">
              Bot<span className="text-primary">Manager</span>
            </h1>
          </div>
          <div className="flex items-center gap-4 text-sm font-medium text-muted-foreground">
            <div className="hidden md:flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              System Operational
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 md:py-12">
        {/* Hero / Stats Section */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">
                Your Bot Fleet
              </h2>
              <p className="text-muted-foreground max-w-lg">
                Manage your automated Minecraft instances. Keep your servers active 24/7 with reliable keep-alive bots.
              </p>
            </div>
            <CreateBotDialog />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass-panel rounded-2xl p-6 flex items-center gap-4">
              <div className="p-3 bg-blue-500/10 rounded-xl text-blue-500">
                <LayoutGrid className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Bots</p>
                <p className="text-2xl font-bold font-display">{totalCount}</p>
              </div>
            </div>
            
            <div className="glass-panel rounded-2xl p-6 flex items-center gap-4">
              <div className="p-3 bg-green-500/10 rounded-xl text-green-500">
                <Activity className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Running Now</p>
                <p className="text-2xl font-bold font-display">{runningCount}</p>
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-6 flex items-center gap-4">
              <div className="p-3 bg-purple-500/10 rounded-xl text-purple-500">
                <Server className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Servers</p>
                <p className="text-2xl font-bold font-display">
                  {bots ? new Set(bots.map(b => b.serverIp)).size : 0}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bot Grid */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <h3 className="text-xl font-semibold flex items-center gap-2">
              Active Instances
              <span className="text-xs font-normal text-muted-foreground px-2 py-0.5 rounded-full bg-secondary/50 border border-white/5">
                {totalCount}
              </span>
            </h3>
          </div>

          {error ? (
            <div className="rounded-2xl border border-destructive/20 bg-destructive/10 p-8 text-center">
              <p className="text-destructive font-semibold">Failed to load bots</p>
              <p className="text-sm text-destructive/80 mt-1">{error.message}</p>
            </div>
          ) : isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-[240px] rounded-2xl bg-card/20 animate-pulse border border-white/5" />
              ))}
            </div>
          ) : bots && bots.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {bots.map((bot) => (
                <BotCard key={bot.id} bot={bot} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center rounded-3xl border border-dashed border-white/10 bg-white/5">
              <div className="mx-auto w-16 h-16 rounded-full bg-secondary/50 flex items-center justify-center mb-4">
                <Box className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-medium mb-2">No bots configured</h3>
              <p className="text-muted-foreground max-w-sm mx-auto mb-6">
                You haven't created any bots yet. Add your first bot to start keeping your servers alive.
              </p>
              <CreateBotDialog />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
