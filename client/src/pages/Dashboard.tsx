import { useState, useMemo } from "react";
import { useBots } from "@/hooks/use-bots";
import { CreateBotDialog } from "@/components/CreateBotDialog";
import { BotCard } from "@/components/BotCard";
import { BotLogs } from "@/components/BotLogs";
import { ThemeToggle } from "@/components/ThemeToggle";
import { QuickStats } from "@/components/QuickStats";
import { BulkActions } from "@/components/BulkActions";
import { SearchFilter } from "@/components/SearchFilter";
import { LiveClock } from "@/components/LiveClock";
import { ParticleBackground } from "@/components/ParticleBackground";
import { NotificationBell } from "@/components/NotificationBell";
import { useKeyboardShortcuts } from "@/components/KeyboardShortcuts";
import { 
  LayoutGrid, 
  Server, 
  Zap, 
  Activity, 
  Box, 
  Shield,
  Cpu,
  Wifi,
  TrendingUp,
  Terminal,
  Home,
  Settings,
  BarChart3,
  Gamepad2,
  RefreshCw,
  Keyboard,
  Sparkles,
  Crown
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function Dashboard() {
  const { data: bots, isLoading, error, refetch } = useBots();
  const [showLogs, setShowLogs] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "running" | "stopped">("all");
  const [createDialogOpen, setCreateDialogOpen] = useState(false);

  useKeyboardShortcuts({
    onToggleLogs: () => setShowLogs(prev => !prev),
    onRefresh: () => refetch(),
    onOpenCreateDialog: () => setCreateDialogOpen(true),
  });

  const filteredBots = useMemo(() => {
    if (!bots) return [];
    
    return bots.filter(bot => {
      const matchesSearch = searchQuery === "" || 
        bot.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
        bot.serverIp.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === "all" ||
        (statusFilter === "running" && bot.isRunning) ||
        (statusFilter === "stopped" && !bot.isRunning);
      
      return matchesSearch && matchesStatus;
    });
  }, [bots, searchQuery, statusFilter]);

  const runningCount = bots?.filter(b => b.isRunning).length || 0;
  const totalCount = bots?.length || 0;
  const serversCount = bots ? new Set(bots.map(b => b.serverIp)).size : 0;
  
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "bots", label: "Bots", icon: Gamepad2, badge: totalCount },
    { id: "stats", label: "Analytics", icon: BarChart3 },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      <ParticleBackground />
      
      <aside className="hidden lg:flex flex-col w-64 border-r border-white/5 dark:border-white/5 bg-card/50 dark:bg-card/30 backdrop-blur-xl relative z-10">
        <div className="p-4 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/50 blur-xl rounded-lg animate-pulse" />
              <div className="relative bg-gradient-to-br from-primary to-primary/50 p-2.5 rounded-xl border border-primary/30">
                <Zap className="w-5 h-5 text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-lg font-display font-bold tracking-tight flex items-center gap-1.5">
                Bot<span className="text-primary">Manager</span>
                <Crown className="w-4 h-4 text-yellow-400" />
              </h1>
              <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                Pro Edition v2.0
              </p>
            </div>
          </div>
        </div>
        
        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                activeTab === item.id
                  ? "bg-primary/10 text-primary border border-primary/20"
                  : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
              )}
              data-testid={`nav-${item.id}`}
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-4 h-4" />
                {item.label}
              </div>
              {item.badge !== undefined && item.badge > 0 && (
                <span className="text-[10px] font-bold bg-primary/20 text-primary px-1.5 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-3 space-y-3">
          <div className="rounded-xl bg-secondary/30 border border-white/5 p-3">
            <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2 flex items-center gap-1.5">
              <Keyboard className="w-3 h-3" />
              Shortcuts
            </div>
            <div className="space-y-1 text-[10px] text-muted-foreground">
              <div className="flex justify-between">
                <span>Toggle Logs</span>
                <kbd className="px-1.5 py-0.5 rounded bg-secondary/50 font-mono">Ctrl+L</kbd>
              </div>
              <div className="flex justify-between">
                <span>Refresh</span>
                <kbd className="px-1.5 py-0.5 rounded bg-secondary/50 font-mono">Ctrl+R</kbd>
              </div>
              <div className="flex justify-between">
                <span>New Bot</span>
                <kbd className="px-1.5 py-0.5 rounded bg-secondary/50 font-mono">Ctrl+N</kbd>
              </div>
            </div>
          </div>
          
          <div className="rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 p-4">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-4 h-4 text-primary" />
              <span className="text-xs font-bold text-primary">System Status</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </div>
              <span className="text-xs text-muted-foreground">All systems online</span>
            </div>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-h-screen relative z-10">
        <div className="absolute inset-0 hero-gradient pointer-events-none" />
        <div className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-30 dark:opacity-50" />
        
        <header className="sticky top-0 z-40 w-full border-b border-white/5 dark:border-white/5 bg-background/80 backdrop-blur-xl" data-testid="header-main">
          <div className="px-4 lg:px-6 h-14 flex items-center justify-between gap-4">
            <div className="lg:hidden flex items-center gap-3">
              <div className="bg-gradient-to-br from-primary to-primary/50 p-2 rounded-xl">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-bold">BotManager</span>
            </div>
            
            <div className="hidden lg:block">
              <LiveClock />
            </div>
            
            <div className="flex items-center gap-2">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className={cn(
                      "h-9 w-9 rounded-xl transition-all",
                      isLoading && "animate-spin"
                    )}
                    onClick={() => refetch()}
                    data-testid="button-refresh"
                  >
                    <RefreshCw className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Refresh (Ctrl+R)</TooltipContent>
              </Tooltip>
              
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className={cn(
                      "h-9 w-9 rounded-xl",
                      showLogs && "bg-primary/10 text-primary"
                    )}
                    onClick={() => setShowLogs(!showLogs)}
                    data-testid="button-toggle-logs"
                  >
                    <Terminal className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Console (Ctrl+L)</TooltipContent>
              </Tooltip>
              
              <NotificationBell />
              <ThemeToggle />
            </div>
          </div>
        </header>

        <main className={cn(
          "flex-1 px-4 lg:px-6 py-6 relative overflow-y-auto",
          showLogs && "pb-80"
        )}>
          <div className="mb-8 animate-slide-up">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-4">
                  <Sparkles className="w-3.5 h-3.5" />
                  Advanced Anti-AFK System
                </div>
                <h2 className="text-3xl lg:text-4xl font-display font-bold mb-2 leading-tight">
                  Command Center
                </h2>
                <p className="text-muted-foreground">
                  Manage your Minecraft bot fleet with real-time monitoring, bulk actions, and advanced controls.
                </p>
              </div>
              <CreateBotDialog />
            </div>

            {bots && bots.length > 0 && (
              <div className="space-y-4">
                <QuickStats bots={bots} />
                <BulkActions bots={bots} />
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-8">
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
              <p className="text-sm font-medium text-muted-foreground mb-1">Running</p>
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
              <p className="text-sm font-medium text-muted-foreground mb-1">Servers</p>
              <p className="text-3xl font-bold font-display">{serversCount}</p>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500/50 via-purple-400/30 to-transparent" />
            </div>

            <div className="stat-card card-hover opacity-0 animate-slide-up stagger-4" data-testid="stat-uptime">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-orange-500/10 rounded-xl text-orange-400 border border-orange-500/20">
                  <Cpu className="w-5 h-5" />
                </div>
              </div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Status</p>
              <p className="text-3xl font-bold font-display text-orange-400">Active</p>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500/50 via-orange-400/30 to-transparent" />
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/5 pb-4">
              <div className="flex items-center gap-3">
                <h3 className="text-xl font-semibold">Bot Fleet</h3>
                <span className={cn(
                  "text-xs font-bold px-2.5 py-1 rounded-full border",
                  totalCount > 0 
                    ? "bg-primary/10 text-primary border-primary/20" 
                    : "bg-secondary/50 text-muted-foreground border-white/5"
                )} data-testid="badge-instance-count">
                  {filteredBots.length} / {totalCount}
                </span>
              </div>
              
              {totalCount > 0 && (
                <SearchFilter
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  statusFilter={statusFilter}
                  onStatusFilterChange={setStatusFilter}
                />
              )}
            </div>

            {error ? (
              <div className="rounded-2xl border border-destructive/20 bg-destructive/5 p-8 text-center" data-testid="error-message">
                <div className="mx-auto w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
                  <Box className="w-8 h-8 text-destructive" />
                </div>
                <p className="text-destructive font-semibold text-lg mb-2">Failed to load bots</p>
                <p className="text-sm text-destructive/70">{error.message}</p>
                <Button 
                  variant="outline" 
                  className="mt-4"
                  onClick={() => refetch()}
                >
                  Try Again
                </Button>
              </div>
            ) : isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div 
                    key={i} 
                    className="h-[320px] rounded-2xl bg-card/30 animate-pulse border border-white/5"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  />
                ))}
              </div>
            ) : filteredBots.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredBots.map((bot, index) => (
                  <div 
                    key={bot.id} 
                    className="opacity-0 animate-slide-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <BotCard bot={bot} />
                  </div>
                ))}
              </div>
            ) : totalCount > 0 ? (
              <div className="py-12 text-center rounded-2xl border border-dashed border-white/10 bg-secondary/10">
                <p className="text-muted-foreground">No bots match your search criteria</p>
                <Button 
                  variant="ghost" 
                  className="mt-2 text-primary"
                  onClick={() => { setSearchQuery(""); setStatusFilter("all"); }}
                >
                  Clear filters
                </Button>
              </div>
            ) : (
              <div className="py-16 text-center rounded-3xl border border-dashed border-white/10 bg-gradient-to-br from-card/30 to-transparent" data-testid="empty-state">
                <div className="relative mx-auto w-24 h-24 mb-6">
                  <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse" />
                  <div className="relative w-full h-full rounded-full bg-secondary/50 flex items-center justify-center border border-white/10">
                    <Gamepad2 className="w-12 h-12 text-muted-foreground" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold font-display mb-2">Ready to Start</h3>
                <p className="text-muted-foreground max-w-md mx-auto mb-8">
                  Create your first bot to keep your Minecraft servers active 24/7 with our advanced anti-AFK technology.
                </p>
                <CreateBotDialog />
              </div>
            )}
          </div>
        </main>

        <BotLogs isOpen={showLogs} onClose={() => setShowLogs(false)} />
      </div>
    </div>
  );
}
