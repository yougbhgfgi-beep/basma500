import { pgTable, serial, text, integer, timestamp } from "drizzle-orm/pg-core";

export const designs = pgTable("designs", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  nameAr: text("name_ar").notNull().default(""),
  category: text("category").notNull().default("love"), // love|birthday|friendship|memories|christmas|letters|interactive
  description: text("description").notNull().default(""),
  demoUrl: text("demo_url").notNull().default(""),
  password: text("password").notNull().default(""),
  imageUrl: text("image_url").notNull().default(""), // صورة المعاينة (مسار داخلي مثل /previews/x.webp أو رابط)
  price: integer("price").notNull().default(150),
  status: text("status").notNull().default("available"), // available|coming|hidden
  sortOrder: integer("sort_order").notNull().default(1),
  theme: text("theme").notNull().default("pink"), // خلفية بديلة لو مفيش صورة
  badge: text("badge").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow(),
});

export const settings = pgTable("settings", {
  id: serial("id").primaryKey(),
  key: text("key").notNull().unique(),
  value: text("value").notNull().default(""),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type Design = typeof designs.$inferSelect;
export type DesignInsert = typeof designs.$inferInsert;
