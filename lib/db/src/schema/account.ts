import { pgTable, text, serial, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const accountTable = pgTable("account", {
  id: serial("id").primaryKey(),
  email: text("email").notNull(),
  name: text("name").notNull(),
  plan: text("plan").notNull().default("free"),
  planExpiresAt: timestamp("plan_expires_at"),
  dataLimitBytes: integer("data_limit_bytes"),
  dataUsedBytes: integer("data_used_bytes").notNull().default(0),
  maxDevices: integer("max_devices").notNull().default(1),
  devicesConnected: integer("devices_connected").notNull().default(0),
});

export const insertAccountSchema = createInsertSchema(accountTable).omit({ id: true });
export type InsertAccount = z.infer<typeof insertAccountSchema>;
export type Account = typeof accountTable.$inferSelect;
