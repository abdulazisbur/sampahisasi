import { db } from '../db/index.js';
import { dailyStatistics, classifications } from '../db/schema.js';
import { eq, desc, sql, gte, lte, and } from 'drizzle-orm';

export const statisticsService = {
    // Get summary stats for dashboard cards
    async getSummary() {
        // Get today's counts
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const todayStats = await db
            .select({
                total: sql<number>`COUNT(*)`,
                organic: sql<number>`SUM(CASE WHEN waste_type = 'Organic' THEN 1 ELSE 0 END)`,
                inorganic: sql<number>`SUM(CASE WHEN waste_type = 'Inorganic' THEN 1 ELSE 0 END)`,
            })
            .from(classifications)
            .where(gte(classifications.classifiedAt, today));

        // Get all-time totals
        const allTime = await db
            .select({
                total: sql<number>`COUNT(*)`,
                organic: sql<number>`SUM(CASE WHEN waste_type = 'Organic' THEN 1 ELSE 0 END)`,
                inorganic: sql<number>`SUM(CASE WHEN waste_type = 'Inorganic' THEN 1 ELSE 0 END)`,
            })
            .from(classifications);

        return {
            today: todayStats[0],
            allTime: allTime[0],
            organicPercentage: allTime[0].total > 0
                ? ((allTime[0].organic / allTime[0].total) * 100).toFixed(1)
                : '0',
            inorganicPercentage: allTime[0].total > 0
                ? ((allTime[0].inorganic / allTime[0].total) * 100).toFixed(1)
                : '0',
        };
    },

    // Get daily breakdown (for charts)
    async getDaily(days = 7) {
        return db
            .select()
            .from(dailyStatistics)
            .orderBy(desc(dailyStatistics.date))
            .limit(days);
    },

    // Get weekly trend data
    async getWeeklyTrend() {
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

        const result = await db
            .select({
                date: sql<string>`DATE(classified_at)`,
                organic: sql<number>`SUM(CASE WHEN waste_type = 'Organic' THEN 1 ELSE 0 END)`,
                inorganic: sql<number>`SUM(CASE WHEN waste_type = 'Inorganic' THEN 1 ELSE 0 END)`,
                total: sql<number>`COUNT(*)`,
            })
            .from(classifications)
            .where(gte(classifications.classifiedAt, sevenDaysAgo))
            .groupBy(sql`DATE(classified_at)`)
            .orderBy(sql`DATE(classified_at)`);

        return result;
    },
};
