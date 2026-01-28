import { useState, useEffect } from "react";
import { Timer } from "lucide-react";

interface ConnectionTimerProps {
  startTime: Date | null;
  isRunning: boolean;
}

export function ConnectionTimer({ startTime, isRunning }: ConnectionTimerProps) {
  const [elapsed, setElapsed] = useState("00:00:00");

  useEffect(() => {
    if (!isRunning || !startTime) {
      setElapsed("00:00:00");
      return;
    }

    const updateElapsed = () => {
      const now = new Date();
      const diff = Math.floor((now.getTime() - startTime.getTime()) / 1000);
      
      const hours = Math.floor(diff / 3600);
      const minutes = Math.floor((diff % 3600) / 60);
      const seconds = diff % 60;
      
      setElapsed(
        `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
      );
    };

    updateElapsed();
    const timer = setInterval(updateElapsed, 1000);
    return () => clearInterval(timer);
  }, [startTime, isRunning]);

  if (!isRunning) return null;

  return (
    <div className="flex items-center gap-1.5 text-[10px] font-mono text-green-400">
      <Timer className="w-3 h-3" />
      <span>{elapsed}</span>
    </div>
  );
}
