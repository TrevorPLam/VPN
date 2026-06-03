import { pgTable, text, serial, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const serversTable = pgTable("servers", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  country: text("country").notNull(),
  city: text("city").notNull(),
  countryCode: text("country_code").notNull(),
  load: integer("load").notNull().default(0),
  ping: integer("ping").notNull().default(0),
  protocol: text("protocol").notNull().default("WireGuard"),
  isRecommended: boolean("is_recommended").notNull().default(false),
  isFavorite: boolean("is_favorite").notNull().default(false),
});

export const insertServerSchema = createInsertSchema(serversTable).omit({ id: true });
export type InsertServer = z.infer<typeof insertServerSchema>;
export type Server = typeof serversTable.$inferSelect;
