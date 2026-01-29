import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Activity, Clock, Server, Zap, Wifi, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

interface HealthData {
  status: string;
  uptime: number;
  uptimeFormatted: string;
  runningBots: number;
  timestamp: string;
}

export function ServerHealth() {
  const { data, isLoading, error } = useQuery<HealthData>({
    queryKey: ['/api/health'],
    refetchInterval: 10000,
  });

  if (isLoading) {
    return (
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/50 border border-white/5">
        <RefreshCw className="w-3.5 h-3.5 text-muted-foreground animate-spin" />
        <span className="text-xs text-muted-foreground">Checking...</span>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500/10 border border-red-500/20">
        <div className="w-2 h-2 rounded-full bg-red-500" />
        <span className="text-xs text-red-400">Offline</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20">
        <div className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
        </div>
        <span className="text-xs text-green-400 font-medium">Online</span>
      </div>
      
      <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/50 border border-white/5">
        <Clock className="w-3.5 h-3.5 text-muted-foreground" />
        <span className="text-xs font-mono text-muted-foreground" data-testid="text-server-uptime">
          {data.uptimeFormatted}
        </span>
      </div>
    </div>
  );
}
