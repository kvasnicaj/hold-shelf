import { and, asc, desc, eq, sql } from "drizzle-orm";
import { getDb } from "#/db/index";
import { articleContentCache, articles } from "#/db/schema";
import { createArticlesRepository } from "#/server/articles-repository";

import type { DashboardRepository } from "#/server/dashboard-runtime";
import {
	activeArticle,
	partiallyRead,
	savedOverMonthAgo,
} from "#/server/db-helpers";

export function createDashboardRepository(): DashboardRepository {
	const db = getDb();
	const articleRepository = createArticlesRepository();

	return {
		getStats: async (userId) => {
			const [stats] = await db
				.select({
					total: sql<number>`COUNT(*)`,
					unread: sql<number>`SUM(CASE WHEN ${articles.isRead} = 0 THEN 1 ELSE 0 END)`,
					readThisWeek: sql<number>`SUM(CASE WHEN ${articles.readAt} >= unixepoch('now', '-7 days') THEN 1 ELSE 0 END)`,
					savedThisWeek: sql<number>`SUM(CASE WHEN ${articles.createdAt} >= unixepoch('now', '-7 days') THEN 1 ELSE 0 END)`,
				})
				.from(articles)
				.where(and(eq(articles.userId, userId), activeArticle()));

			return stats ?? null;
		},
		getRecentArticles: async (userId) => {
			const shelfArticles = () =>
				db
					.select({
						id: articles.id,
						title: articles.title,
						hostname: articles.hostname,
						url: articles.url,
						faviconUrl: articles.faviconUrl,
						wordCount: articleContentCache.wordCount,
						isFavorite: articles.isFavorite,
						isRead: articles.isRead,
					})
					.from(articles)
					.leftJoin(
						articleContentCache,
						eq(articleContentCache.articleId, articles.id),
					);
			const ownedActive = and(eq(articles.userId, userId), activeArticle());
			const unread = and(ownedActive, eq(articles.isRead, false));
			// Allow room for the lead, five suggestions and five distinct recent saves.
			const [recent, newest, oldest] = await Promise.all([
				shelfArticles()
					.where(ownedActive)
					.orderBy(desc(articles.createdAt), asc(articles.id))
					.limit(11),
				shelfArticles()
					.where(unread)
					.orderBy(desc(articles.createdAt), asc(articles.id))
					.limit(6),
				shelfArticles()
					.where(and(unread, savedOverMonthAgo()))
					.orderBy(asc(articles.createdAt), asc(articles.id))
					.limit(2),
			]);
			const ids = new Set(
				[...recent, ...newest, ...oldest].map((item) => item.id),
			);
			const tags = await articleRepository.listArticleTags([...ids]);
			const withTags = (items: typeof recent) =>
				items.map((item) => ({
					...item,
					tags: tags
						.filter((tag) => tag.articleId === item.id)
						.map(({ id, name, color }) => ({ id, name, color })),
				}));
			return {
				recentlySaved: withTags(recent),
				newestUnread: withTags(newest),
				oldestUnread: withTags(oldest),
			};
		},
	};
}

export async function libraryOverview(userId: string) {
	const db = getDb();
	const where = and(eq(articles.userId, userId), activeArticle());
	const [[counts], sources, months] = await Promise.all([
		db
			.select({
				all: sql<number>`count(*)`,
				unread: sql<number>`count(*) filter(where ${articles.isRead}=0)`,
				favorites: sql<number>`count(*) filter(where ${articles.isFavorite}=1)`,
				reading: sql<number>`count(*) filter(where ${partiallyRead()})`,
			})
			.from(articles)
			.where(where),
		db
			.select({ name: articles.hostname, count: sql<number>`count(*)` })
			.from(articles)
			.where(where)
			.groupBy(articles.hostname)
			.orderBy(sql`count(*) desc`, articles.hostname),
		db
			.selectDistinct({
				month: sql<
					string | null
				>`strftime('%Y-%m',${articles.createdAt},'unixepoch')`,
			})
			.from(articles)
			.where(where)
			.orderBy(sql`1 desc`),
	]);
	return {
		...counts,
		months: months.flatMap(({ month }) => (month ? [month] : [])),
		read: counts.all - counts.unread,
		sources: sources.flatMap(({ name, count }) =>
			name ? [{ name, count }] : [],
		),
	};
}
