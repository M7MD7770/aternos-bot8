import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

interface KeyboardShortcutsProps {
  onToggleLogs: () => void;
  onRefresh: () => void;
  onOpenCreateDialog: () => void;
}

export function useKeyboardShortcuts({
  onToggleLogs,
  onRefresh,
  onOpenCreateDialog,
}: KeyboardShortcutsProps) {
  const { toast } = useToast();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      if (e.ctrlKey || e.metaKey) {
        switch (e.key.toLowerCase()) {
          case 'l':
            e.preventDefault();
            onToggleLogs();
            break;
          case 'r':
            e.preventDefault();
            onRefresh();
            toast({ title: "Refreshed", description: "Bot list updated" });
            break;
          case 'n':
            e.preventDefault();
            onOpenCreateDialog();
            break;
          case '/':
            e.preventDefault();
            toast({
              title: "Keyboard Shortcuts",
              description: "Ctrl+L: Logs | Ctrl+R: Refresh | Ctrl+N: New Bot",
            });
            break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onToggleLogs, onRefresh, onOpenCreateDialog, toast]);
}
