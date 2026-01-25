import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { z } from "zod";

// Type definitions matching schema/routes
export type Bot = z.infer<typeof api.bots.list.responses[200]>[number];
export type CreateBotInput = z.infer<typeof api.bots.create.input>;
export type UpdateBotInput = { isRunning: boolean };
export type BotSettings = {
  canJump?: boolean;
  canHit?: boolean;
  canLook?: boolean;
};

// ============================================
// BOT HOOKS
// ============================================

// GET /api/bots
export function useBots() {
  return useQuery({
    queryKey: [api.bots.list.path],
    queryFn: async () => {
      const res = await fetch(api.bots.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch bots");
      return api.bots.list.responses[200].parse(await res.json());
    },
    // Poll every 5 seconds to keep status fresh
    refetchInterval: 5000,
  });
}

// POST /api/bots
export function useCreateBot() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateBotInput) => {
      const validated = api.bots.create.input.parse(data);
      const res = await fetch(api.bots.create.path, {
        method: api.bots.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.bots.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to create bot");
      }
      return api.bots.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.bots.list.path] });
    },
  });
}

// DELETE /api/bots/:id
export function useDeleteBot() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.bots.delete.path, { id });
      const res = await fetch(url, { 
        method: api.bots.delete.method, 
        credentials: "include" 
      });
      
      if (!res.ok) {
        if (res.status === 404) throw new Error("Bot not found");
        throw new Error("Failed to delete bot");
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.bots.list.path] });
    },
  });
}

// POST /api/bots/:id/toggle
export function useToggleBot() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, isRunning }: { id: number; isRunning: boolean }) => {
      const url = buildUrl(api.bots.toggle.path, { id });
      const res = await fetch(url, {
        method: api.bots.toggle.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isRunning }),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 404) throw new Error("Bot not found");
        throw new Error("Failed to toggle bot status");
      }
      return api.bots.toggle.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.bots.list.path] });
    },
  });
}

// PATCH /api/bots/:id/settings
export function useUpdateBotSettings() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, settings }: { id: number; settings: Partial<BotSettings> }) => {
      const url = buildUrl(api.bots.updateSettings.path, { id });
      const res = await fetch(url, {
        method: api.bots.updateSettings.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 404) throw new Error("Bot not found");
        throw new Error("Failed to update bot settings");
      }
      return api.bots.updateSettings.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.bots.list.path] });
    },
  });
}
