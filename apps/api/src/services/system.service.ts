import { db } from '../db/index.js';
import { systemStatus, aiModels } from '../db/schema.js';
import { eq, desc } from 'drizzle-orm';

export const systemService = {
    // Get all service statuses
    async getStatus() {
        return db.select().from(systemStatus);
    },

    // Update service status
    async updateStatus(serviceName: string, status: string, latencyMs?: number) {
        const existing = await db
            .select()
            .from(systemStatus)
            .where(eq(systemStatus.serviceName, serviceName))
            .limit(1);

        if (existing.length > 0) {
            return db
                .update(systemStatus)
                .set({ status, latencyMs, lastChecked: new Date() })
                .where(eq(systemStatus.serviceName, serviceName));
        }

        return db.insert(systemStatus).values({
            serviceName,
            status,
            latencyMs,
        });
    },

    // Get active AI model
    async getActiveModel() {
        const result = await db
            .select()
            .from(aiModels)
            .where(eq(aiModels.isActive, true))
            .limit(1);
        return result[0] || null;
    },

    // Get all AI models
    async getAllModels() {
        return db.select().from(aiModels).orderBy(desc(aiModels.trainedAt));
    },
};
