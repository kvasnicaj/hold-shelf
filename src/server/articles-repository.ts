import { and, asc, desc, eq, getTableColumns, inArray, sql } from "drizzle-orm";
import { getDb } from "#/db/index";
import {
	articleContentCache,
	articles,
	articleTags,
	articleTrash,
	readingProgress,
	tags,
} from "#/db/schema";
import { withQuotaErrors } from "#/server/account-quota";
import { extractArticleContent } from "#/server/article-content";
import type { ArticlesRepository } from "#/server/articles-service";
import {
	ArticleAlreadyExistsError,
	getCachedArticleContent,
} from "#/server/articles-service";
import { scheduleBackground } from "#/server/background";
import {
	activeArticle,
	chunks,
	partiallyRead,
	readingDuration,
	savedOverMonthAgo,
} from "#/server/db-helpers";

export function createArticlesRepository(): ArticlesRepository {
	const db = getDb();

	return {
		listArticles: async ({
			inProgress,
			untagged,
			duration,
			source,
			saved,
			userId,
			isRead,
			isFavorite,
			tagId,
			tagIds,
			search,
			sort,
			limit,
			offset,
		}) => {
			const conditions = [eq(articles.userId, userId), activeArticle()];

			if (isRead !== undefined) {
				conditions.push(eq(articles.isRead, isRead));
			}

			if (isFavorite !== undefined) {
				conditions.push(eq(articles.isFavorite, isFavorite));
			}

			if (inProgress) conditions.push(partiallyRead());
			if (untagged)
				conditions.push(
					sql`not exists(select 1 from article_tags where article_id = ${articles.id})`,
				);
			if (source) conditions.push(eq(articles.hostname, source));
			if (saved === "older") conditions.push(savedOverMonthAgo());
			else if (saved) {
				const start = saved.length === 4 ? `${saved}-01-01` : `${saved}-01`;
				conditions.push(
					sql`${articles.createdAt} >= unixepoch(${start}) and ${articles.createdAt} < unixepoch(${start},${saved.length === 4 ? "+1 year" : "+1 month"})`,
				);
			}
			if (duration) conditions.push(readingDuration(duration));
			const selectedTagIds = tagIds?.length ? tagIds : tagId ? [tagId] : [];

			if (selectedTagIds.length > 0) {
				const articleIdsWithTag = db
					.select({ articleId: articleTags.articleId })
					.from(articleTags)
					.where(inArray(articleTags.tagId, selectedTagIds));

				conditions.push(inArray(articles.id, articleIdsWithTag));
			}

			const query = search?.trim();
			if (query) {
				const term = `%${query}%`;
				conditions.push(
					sql`(${articles.title} LIKE ${term} OR ${articles.description} LIKE ${term} OR ${articles.url} LIKE ${term} OR ${articles.hostname} LIKE ${term} OR EXISTS (SELECT 1 FROM article_content_cache WHERE article_content_cache.article_id = ${articles.id} AND article_content_cache.plain_text LIKE ${term}))`,
				);
			}

			const where = and(...conditions);
			const orderBy =
				sort === "oldest"
					? asc(articles.createdAt)
					: sort === "title"
						? asc(articles.title)
						: desc(articles.createdAt);

			const [rows, countResult] = await Promise.all([
				db
					.select({
						...getTableColumns(articles),
						wordCount: sql<
							number | null
						>`(select word_count from article_content_cache where article_id = ${articles.id})`,
						progress: sql<
							number | null
						>`(select progress from ${readingProgress} where article_id = ${articles.id})`,
						// About 240 characters of saved text around the first match,
						// so a result found only in the body shows why it matched.
						matchExcerpt: query
							? sql<
									string | null
								>`(SELECT substr(article_content_cache.plain_text, max(1, instr(lower(article_content_cache.plain_text), lower(${query})) - 80), 240) FROM article_content_cache WHERE article_content_cache.article_id = ${articles.id} AND instr(lower(article_content_cache.plain_text), lower(${query})) > 0)`
							: sql<null>`NULL`,
					})
					.from(articles)
					.where(where)
					.orderBy(orderBy, asc(articles.id))
					.limit(limit)
					.offset(offset),
				db.select({ count: sql<number>`count(*)` }).from(articles).where(where),
			]);

			return {
				rows,
				total: countResult[0]?.count ?? 0,
			};
		},
		listArticleTags: async (articleIds) => {
			if (articleIds.length === 0) {
				return [];
			}

			return db
				.select({
					articleId: articleTags.articleId,
					id: tags.id,
					name: tags.name,
					color: tags.color,
				})
				.from(articleTags)
				.innerJoin(tags, eq(articleTags.tagId, tags.id))
				.where(inArray(articleTags.articleId, articleIds));
		},
		getArticleById: async ({ userId, id }) => {
			const [article] = await db
				.select()
				.from(articles)
				.where(
					and(
						eq(articles.userId, userId),
						eq(articles.id, id),
						activeArticle(),
					),
				)
				.limit(1);

			return article ?? null;
		},
		findArticleByUrl: async ({ userId, url }) => {
			const [existing] = await db
				.select({ id: articles.id })
				.from(articles)
				.where(
					and(
						eq(articles.userId, userId),
						eq(articles.url, url),
						activeArticle(),
					),
				)
				.limit(1);

			return existing ?? null;
		},
		createArticle: async ({ userId, url, metadata }) => {
			const [article] = await withQuotaErrors(async () =>
				db
					.insert(articles)
					.values({
						userId,
						url,
						title: metadata.title,
						description: metadata.description,
						hostname: metadata.hostname,
						faviconUrl: metadata.faviconUrl,
					})
					.onConflictDoNothing()
					.returning(),
			);

			if (!article) {
				const [existing] = await db
					.select()
					.from(articles)
					.where(and(eq(articles.userId, userId), eq(articles.url, url)))
					.limit(1);
				if (existing) {
					const restored = await db
						.delete(articleTrash)
						.where(eq(articleTrash.articleId, existing.id))
						.returning();
					if (restored.length) return existing;
					throw new ArticleAlreadyExistsError({ articleId: existing.id, url });
				}
				throw new Error("Could not save article.");
			}
			scheduleBackground(() =>
				getCachedArticleContent({
					repo: createArticlesRepository(),
					articleId: article.id,
					sourceUrl: article.url,
					extractArticleContentFn: extractArticleContent,
					now: () => new Date(),
				}),
			);
			return article;
		},
		getArticleContentCache: async (articleId) => {
			const [cache] = await db
				.select()
				.from(articleContentCache)
				.where(eq(articleContentCache.articleId, articleId))
				.limit(1);

			return cache ?? null;
		},
		upsertArticleContentCache: async (data) => {
			const [cache] = await withQuotaErrors(async () =>
				db
					.insert(articleContentCache)
					.values(data)
					.onConflictDoUpdate({
						target: articleContentCache.articleId,
						set: {
							status: data.status,
							markdown: data.markdown,
							plainText: data.plainText,
							wordCount: data.wordCount,
							failureReason: data.failureReason,
							sourceUrl: data.sourceUrl,
							extractionVersion: data.extractionVersion,
							fetchedAt: data.fetchedAt,
							updatedAt: data.updatedAt,
						},
						// Background capture, reader visits and refresh can extract
						// concurrently. A failed extraction never replaces a ready copy,
						// including one written after this request read the cache.
						setWhere: sql`excluded.status = 'ready' OR ${articleContentCache.status} <> 'ready'`,
					})
					.returning(),
			);
			const stored =
				cache ??
				(
					await db
						.select()
						.from(articleContentCache)
						.where(eq(articleContentCache.articleId, data.articleId))
						.limit(1)
				)[0];

			if (!stored) {
				throw new Error("Failed to store article content cache.");
			}

			return stored;
		},
		updateArticle: async ({ userId, id, changes }) => {
			await db
				.update(articles)
				.set(changes)
				.where(and(eq(articles.id, id), eq(articles.userId, userId)));
		},
		deleteArticles: async ({ userId, ids }) => {
			const owned = (
				await Promise.all(
					chunks(ids, 90).map((batch) =>
						db
							.select({ id: articles.id })
							.from(articles)
							.where(
								and(inArray(articles.id, batch), eq(articles.userId, userId)),
							),
					),
				)
			).flat();
			const statements = chunks(owned).map((batch) =>
				db
					.insert(articleTrash)
					.values(batch.map(({ id }) => ({ articleId: id })))
					.onConflictDoNothing(),
			);
			if (statements.length)
				await db.batch([statements[0], ...statements.slice(1)]);
		},
	};
}
