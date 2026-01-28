import { useState, useEffect, useRef } from "react";
import { Terminal, X, Minimize2, Maximize2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface LogEntry {
  id: string;
  timestamp: Date;
  type: "info" | "success" | "error" | "warning";
  message: string;
  botId?: number;
  botName?: string;
}

interface BotLogsProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BotLogs({ isOpen, onClose }: BotLogsProps) {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isMinimized, setIsMinimized] = useState(false);
  const logsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initialLogs: LogEntry[] = [
      {
        id: "1",
        timestamp: new Date(),
        type: "info",
        message: "Bot Manager initialized",
      },
      {
        id: "2",
        timestamp: new Date(),
        type: "success",
        message: "System ready - waiting for commands",
      },
    ];
    setLogs(initialLogs);
  }, []);

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  const clearLogs = () => {
    setLogs([{
      id: Date.now().toString(),
      timestamp: new Date(),
      type: "info",
      message: "Logs cleared",
    }]);
  };

  const getTypeColor = (type: LogEntry["type"]) => {
    switch (type) {
      case "success": return "text-green-400";
      case "error": return "text-red-400";
      case "warning": return "text-yellow-400";
      default: return "text-blue-400";
    }
  };

  const getTypeLabel = (type: LogEntry["type"]) => {
    switch (type) {
      case "success": return "SUCCESS";
      case "error": return "ERROR";
      case "warning": return "WARN";
      default: return "INFO";
    }
  };

  if (!isOpen) return null;

  return (
    <div className={cn(
      "fixed bottom-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-xl border-t border-white/10 transition-all duration-300",
      isMinimized ? "h-12" : "h-80"
    )}>
      <div className="flex items-center justify-between px-4 h-12 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-primary" />
            <span className="font-semibold text-sm">Console</span>
          </div>
          <span className="text-xs text-muted-foreground bg-secondary/50 px-2 py-0.5 rounded-full">
            {logs.length} entries
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={clearLogs}
            data-testid="button-clear-logs"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => setIsMinimized(!isMinimized)}
            data-testid="button-minimize-logs"
          >
            {isMinimized ? <Maximize2 className="h-3.5 w-3.5" /> : <Minimize2 className="h-3.5 w-3.5" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={onClose}
            data-testid="button-close-logs"
          >
            <X className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
      
      {!isMinimized && (
        <div className="h-[calc(100%-3rem)] overflow-y-auto p-4 font-mono text-xs space-y-1">
          {logs.map((log) => (
            <div key={log.id} className="flex items-start gap-3 hover:bg-white/5 rounded px-2 py-1">
              <span className="text-muted-foreground shrink-0">
                {log.timestamp.toLocaleTimeString()}
              </span>
              <span className={cn("shrink-0 font-bold w-16", getTypeColor(log.type))}>
                [{getTypeLabel(log.type)}]
              </span>
              {log.botName && (
                <span className="text-purple-400 shrink-0">[{log.botName}]</span>
              )}
              <span className="text-foreground">{log.message}</span>
            </div>
          ))}
          <div ref={logsEndRef} />
        </div>
      )}
    </div>
  );
}
