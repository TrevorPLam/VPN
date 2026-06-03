import { pgTable, text, serial, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const connectionStateTable = pgTable("connection_state", {
  id: serial("id").primaryKey(),
  status: text("status").notNull().default("disconnected"),
  serverId: integer("server_id"),
  serverName: text("server_name"),
  country: text("country"),
  countryCode: text("country_code"),
  protocol: text("protocol"),
  ip: text("ip"),
  connectedAt: timestamp("connected_at"),
  downloadBytes: integer("download_bytes").notNull().default(0),
  uploadBytes: integer("upload_bytes").notNull().default(0),
});

export const connectionSessionsTable = pgTable("connection_sessions", {
  id: serial("id").primaryKey(),
  serverId: integer("server_id").notNull(),
  serverName: text("server_name").notNull(),
  country: text("country").notNull(),
  countryCode: text("country_code").notNull(),
  protocol: text("protocol").notNull(),
  connectedAt: timestamp("connected_at").notNull(),
  disconnectedAt: timestamp("disconnected_at").notNull(),
  downloadBytes: integer("download_bytes").notNull().default(0),
  uploadBytes: integer("upload_bytes").notNull().default(0),
  durationSeconds: integer("duration_seconds").notNull().default(0),
});

export const insertConnectionSessionSchema = createInsertSchema(connectionSessionsTable).omit({ id: true });
export type InsertConnectionSession = z.infer<typeof insertConnectionSessionSchema>;
export type ConnectionSession = typeof connectionSessionsTable.$inferSelect;
export type ConnectionState = typeof connectionStateTable.$inferSelect;
