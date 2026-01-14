import { mysqlTable, int, varchar, datetime, decimal, text, boolean } from 'drizzle-orm/mysql-core';
import { sql, relations } from 'drizzle-orm';

// =============================================================
// USER MANAGEMENT (Better Auth compatible)
// =============================================================
export const users = mysqlTable('users', {
  id: int('id').primaryKey().autoincrement(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  name: varchar('name', { length: 255 }),
  role: varchar('role', { length: 50 }).notNull().default('operator'), // 'admin' | 'operator'
  password: varchar('password', { length: 255 }),
  image: varchar('image', { length: 500 }),
  emailVerified: boolean('email_verified').default(false),
  createdAt: datetime('created_at').notNull().default(sql`CURRENT_TIMESTAMP`),
  updatedAt: datetime('updated_at').notNull().default(sql`CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`),
});

export const sessions = mysqlTable('sessions', {
  id: varchar('id', { length: 255 }).primaryKey(),
  userId: int('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  token: varchar('token', { length: 255 }).notNull().unique(),
  expiresAt: datetime('expires_at').notNull(),
  ipAddress: varchar('ip_address', { length: 45 }),
  userAgent: text('user_agent'),
});

export const accounts = mysqlTable('accounts', {
  id: varchar('id', { length: 255 }).primaryKey(),
  userId: int('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  accountId: varchar('account_id', { length: 255 }).notNull(),
  providerId: varchar('provider_id', { length: 255 }).notNull(),
  accessToken: text('access_token'),
  refreshToken: text('refresh_token'),
  expiresAt: datetime('expires_at'),
});

// =============================================================
// WASTE CLASSIFICATION (Core Domain)
// =============================================================
export const classifications = mysqlTable('classifications', {
  id: int('id').primaryKey().autoincrement(),
  itemName: varchar('item_name', { length: 255 }).notNull(),
  wasteType: varchar('waste_type', { length: 50 }).notNull(), // 'Organic' | 'Inorganic'
  confidence: decimal('confidence', { precision: 5, scale: 2 }).notNull(),
  imageUrl: text('image_url'),
  processingTimeMs: int('processing_time_ms'),
  classifiedAt: datetime('classified_at').notNull().default(sql`CURRENT_TIMESTAMP`),
  createdById: int('created_by_id').references(() => users.id),
});

// =============================================================
// ANALYTICS (Populated by Spark batch jobs)
// =============================================================
export const dailyStatistics = mysqlTable('daily_statistics', {
  id: int('id').primaryKey().autoincrement(),
  date: datetime('date').notNull().unique(),
  totalItems: int('total_items').notNull().default(0),
  organicCount: int('organic_count').notNull().default(0),
  inorganicCount: int('inorganic_count').notNull().default(0),
  organicWeight: decimal('organic_weight', { precision: 10, scale: 2 }),
  inorganicWeight: decimal('inorganic_weight', { precision: 10, scale: 2 }),
});

// =============================================================
// SYSTEM HEALTH
// =============================================================
export const systemStatus = mysqlTable('system_status', {
  id: int('id').primaryKey().autoincrement(),
  serviceName: varchar('service_name', { length: 100 }).notNull(),
  status: varchar('status', { length: 50 }).notNull().default('offline'),
  latencyMs: int('latency_ms').default(0),
  lastChecked: datetime('last_checked').default(sql`CURRENT_TIMESTAMP`),
});

export const aiModels = mysqlTable('ai_models', {
  id: int('id').primaryKey().autoincrement(),
  version: varchar('version', { length: 50 }).notNull(),
  isActive: boolean('is_active').notNull().default(false),
  accuracy: decimal('accuracy', { precision: 5, scale: 2 }),
  trainedAt: datetime('trained_at'),
});

// =============================================================
// RELATIONS
// =============================================================
export const usersRelations = relations(users, ({ many }) => ({
  sessions: many(sessions),
  accounts: many(accounts),
  classifications: many(classifications),
}));

export const classificationsRelations = relations(classifications, ({ one }) => ({
  createdBy: one(users, {
    fields: [classifications.createdById],
    references: [users.id],
  }),
}));
