import { sql } from "drizzle-orm";
import { articles } from "#/db/schema";

export { chunks } from "#/lib/helpers";
export function activeArticle() {
	return sql`NOT EXISTS (SELECT 1 FROM article_trash WHERE article_trash.article_id = ${articles.id})`;
}

export function partiallyRead() {
	return sql`exists(select 1 from reading_progress where article_id=${articles.id} and progress between 1 and 9799)`;
}
export function savedOverMonthAgo() {
	return sql`${articles.createdAt} < unixepoch('now','-30 days')`;
}
export function readingDuration(duration: "short" | "medium" | "long") {
	const minutes = sql`round(word_count / 220.0)`;
	const range =
		duration === "short"
			? sql`${minutes}<5`
			: duration === "medium"
				? sql`${minutes} between 5 and 15`
				: sql`${minutes}>15`;
	return sql`exists(select 1 from article_content_cache where article_id = ${articles.id} and word_count>0 and ${range})`;
}
