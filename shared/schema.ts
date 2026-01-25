
import { pgTable, text, serial, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const bots = pgTable("bots", {
  id: serial("id").primaryKey(),
  serverIp: text("server_ip").notNull(),
  username: text("username").notNull(),
  version: text("version"),
  isRunning: boolean("is_running").default(false),
  canJump: boolean("can_jump").default(true),
  canHit: boolean("can_hit").default(true),
  canLook: boolean("can_look").default(true),
  canWalk: boolean("can_walk").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertBotSchema = createInsertSchema(bots).omit({ 
  id: true, 
  createdAt: true,
  isRunning: true 
});

export type Bot = typeof bots.$inferSelect;
export type InsertBot = z.infer<typeof insertBotSchema>;
export type CreateBotRequest = InsertBot;
export type UpdateBotRequest = Partial<InsertBot>;
