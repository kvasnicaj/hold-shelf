import type { QueueArticles } from "./types";
export const LANDING_PAGE_TITLE =
	"Hold Shelf | Save articles you'll actually read";

export const LANDING_PAGE_DESCRIPTION =
	"Save articles from the web or Chrome. Hold Shelf keeps their text, remembers where you stopped reading, and shows what has waited longest.";

export const LANDING_PAGE_CANONICAL_URL = "https://hold-shelf.com/";

export const LANDING_PAGE_OG_IMAGE_URL =
	"https://hold-shelf.com/brand/social-card.png";

export const CHROME_EXTENSION_URL =
	"https://chromewebstore.google.com/detail/hold-shelf/pbadpcgedkohkechgiciabdafiddhjkj";

export function getHomeSummary(stats: { unread: number; total: number }) {
	if (!stats.total) return undefined;
	return stats.unread === 1
		? "1 unread article"
		: `${stats.unread} unread articles`;
}

export const LANDING_FEATURES = [
	{
		title: "Save in one step",
		text: "Paste a link, press S, or use the Chrome extension. Add tags now or later.",
	},
	{
		title: "The text stays with you",
		text: "Hold Shelf stores each article’s text when you save it, so it still opens if the page changes or goes away.",
	},
	{
		title: "Pick up where you stopped",
		text: "Your place is saved as you scroll. Home leads with what you were reading and what has waited longest.",
	},
] as const;

/** Example shelf for the landing preview; real essays at their real addresses. */
export const LANDING_PREVIEW = {
	continueReading: {
		title: "How to Do Great Work",
		hostname: "paulgraham.com",
		percent: 42,
		note: "42% read · about 30 min left",
	},
	unread: [
		{
			title: "Impossible Components",
			hostname: "overreacted.io",
			note: "Saved today",
			isFavorite: false,
		},
		{
			title: "Write code that is easy to delete, not easy to extend",
			hostname: "programmingisterrible.com",
			note: "Unread for 4 days",
			isFavorite: true,
		},
		{
			title: "The Web’s Grain",
			hostname: "frankchimero.com",
			note: "Unread for 12 days",
			isFavorite: false,
		},
	],
} as const;

export function getHomeQueue(
	{ newestUnread, oldestUnread, recentlySaved }: QueueArticles,
	leadId?: string,
) {
	const recent = recentlySaved.filter((article) => article.id !== leadId);
	if (recentlySaved.length <= 5) {
		return {
			upNext: [],
			recent: [
				...recent.filter((a) => !a.isRead),
				...recent.filter((a) => a.isRead),
			],
			small: true,
		};
	}
	const upNext = newestUnread
		.filter((article) => article.id !== leadId)
		.slice(0, 5);
	// Reserve the last slot for one older save when the backlog exceeds the preview.
	const older = oldestUnread.find(
		(article) =>
			article.id !== leadId && !upNext.some((item) => item.id === article.id),
	);
	if (older && upNext.length === 5) upNext[4] = older;
	const queued = new Set(upNext.map((article) => article.id));
	return {
		upNext,
		recent: recent.filter((article) => !queued.has(article.id)).slice(0, 5),
		small: false,
	};
}
