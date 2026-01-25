
import { db } from "./db";
import {
  bots,
  type InsertBot,
  type Bot
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getBots(): Promise<Bot[]>;
  getBot(id: number): Promise<Bot | undefined>;
  createBot(bot: InsertBot): Promise<Bot>;
  deleteBot(id: number): Promise<void>;
  updateBotStatus(id: number, isRunning: boolean): Promise<Bot>;
  updateBotSettings(id: number, settings: Partial<Bot>): Promise<Bot>;
}

export class DatabaseStorage implements IStorage {
  async getBots(): Promise<Bot[]> {
    return await db.select().from(bots);
  }

  async getBot(id: number): Promise<Bot | undefined> {
    const [bot] = await db.select().from(bots).where(eq(bots.id, id));
    return bot;
  }

  async createBot(insertBot: InsertBot): Promise<Bot> {
    const [bot] = await db.insert(bots).values(insertBot).returning();
    return bot;
  }

  async deleteBot(id: number): Promise<void> {
    await db.delete(bots).where(eq(bots.id, id));
  }

  async updateBotStatus(id: number, isRunning: boolean): Promise<Bot> {
    const [bot] = await db
      .update(bots)
      .set({ isRunning })
      .where(eq(bots.id, id))
      .returning();
    return bot;
  }

  async updateBotSettings(id: number, settings: Partial<Bot>): Promise<Bot> {
    const [bot] = await db
      .update(bots)
      .set(settings)
      .where(eq(bots.id, id))
      .returning();
    return bot;
  }
}

export const storage = new DatabaseStorage();
