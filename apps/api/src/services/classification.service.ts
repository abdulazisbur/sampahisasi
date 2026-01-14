import { db } from '../db/index.js';
import { classifications, dailyStatistics } from '../db/schema.js';
import { eq, desc, sql, and, gte, lte } from 'drizzle-orm';

export interface CreateClassificationDto {
    itemName: string;
    wasteType: 'Organic' | 'Inorganic';
    confidence: number;
    imageUrl?: string;
    processingTimeMs?: number;
    createdById?: number;
}

export const classificationService = {
    // Get recent classifications (paginated)
    async getRecent(limit = 10, offset = 0) {
        return db
            .select()
            .from(classifications)
            .orderBy(desc(classifications.classifiedAt))
            .limit(limit)
            .offset(offset);
    },

    // Get classification by ID
    async getById(id: number) {
        const result = await db
            .select()
            .from(classifications)
            .where(eq(classifications.id, id))
            .limit(1);
        return result[0] || null;
    },

    // Create new classification
    async create(data: CreateClassificationDto) {
        const result = await db.insert(classifications).values({
            itemName: data.itemName,
            wasteType: data.wasteType,
            confidence: String(data.confidence),
            imageUrl: data.imageUrl,
            processingTimeMs: data.processingTimeMs,
            createdById: data.createdById,
        });
        return result;
    },

    // Get today's summary
    async getTodaySummary() {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const result = await db
            .select({
                total: sql<number>`COUNT(*)`,
                organic: sql<number>`SUM(CASE WHEN waste_type = 'Organic' THEN 1 ELSE 0 END)`,
                inorganic: sql<number>`SUM(CASE WHEN waste_type = 'Inorganic' THEN 1 ELSE 0 END)`,
            })
            .from(classifications)
            .where(gte(classifications.classifiedAt, today));

        return result[0];
    },

    // Delete classification
    async delete(id: number) {
        return db.delete(classifications).where(eq(classifications.id, id));
    },
};
