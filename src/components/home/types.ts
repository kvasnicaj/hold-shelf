import type { DashboardRecentArticle } from "#/server/dashboard-runtime";

export type RecentArticle = {
	id: string;
	url: string;
	title: string | null;
	hostname: string | null;
	faviconUrl: string | null;
	isRead: boolean;
	createdAt?: Date | null;
};

export type QueueArticles = {
	newestUnread: DashboardRecentArticle[];
	oldestUnread: DashboardRecentArticle[];
	recentlySaved: DashboardRecentArticle[];
};
export type InProgressArticle = RecentArticle & {
	progress: number;
	wordCount?: number | null;
};
