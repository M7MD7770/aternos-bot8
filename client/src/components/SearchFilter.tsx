import { Search, Filter, X, Server, Activity } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SearchFilterProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  statusFilter: "all" | "running" | "stopped";
  onStatusFilterChange: (status: "all" | "running" | "stopped") => void;
}

export function SearchFilter({ 
  searchQuery, 
  onSearchChange, 
  statusFilter, 
  onStatusFilterChange 
}: SearchFilterProps) {
  const filters = [
    { id: "all", label: "All", icon: Server },
    { id: "running", label: "Online", icon: Activity },
    { id: "stopped", label: "Offline", icon: Server },
  ] as const;

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search bots by name or server..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 pr-10 h-10 rounded-xl bg-secondary/30 border-white/10"
          data-testid="input-search-bots"
        />
        {searchQuery && (
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
            onClick={() => onSearchChange("")}
          >
            <X className="w-3.5 h-3.5" />
          </Button>
        )}
      </div>
      
      <div className="flex items-center gap-1 p-1 rounded-xl bg-secondary/30 border border-white/5">
        {filters.map((filter) => (
          <Button
            key={filter.id}
            variant="ghost"
            size="sm"
            onClick={() => onStatusFilterChange(filter.id)}
            className={cn(
              "h-8 rounded-lg gap-1.5 text-xs",
              statusFilter === filter.id 
                ? "bg-primary/10 text-primary hover:bg-primary/20" 
                : "text-muted-foreground hover:text-foreground"
            )}
            data-testid={`filter-${filter.id}`}
          >
            <filter.icon className="w-3.5 h-3.5" />
            {filter.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
