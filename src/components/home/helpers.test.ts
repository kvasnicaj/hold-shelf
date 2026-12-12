import { expect, it } from "vitest";
import { sampleArticle } from "#/stories/fixtures";
import { getHomeQueue, getHomeSummary } from "./helpers";

it("labels the library unread total and leaves empty onboarding alone", () => {
	expect(getHomeSummary({ unread: 0, total: 0 })).toBeUndefined();
	expect(getHomeSummary({ unread: 0, total: 7 })).toBe("0 unread articles");
	expect(getHomeSummary({ unread: 3, total: 7 })).toBe("3 unread articles");
});
it("reserves a place for an older unread save and never repeats the lead", () => {
	const saves = Array.from({ length: 11 }, (_, id) => ({
		...sampleArticle,
		id: String(id),
	}));
	const { upNext, recent } = getHomeQueue(
		{
			recentlySaved: saves,
			newestUnread: saves.slice(0, 6),
			oldestUnread: [saves[10]],
		},
		"0",
	);
	expect(upNext.map((a) => a.id)).toEqual(["1", "2", "3", "4", "10"]);
	expect(recent.map((a) => a.id)).toEqual(["5", "6", "7", "8", "9"]);
});
it("uses a single list through five saves and splits at six", () => {
	const saves = Array.from({ length: 6 }, (_, id) => ({
		...sampleArticle,
		id: String(id),
	}));
	const queue = (n: number) =>
		getHomeQueue(
			{
				recentlySaved: saves.slice(0, n),
				newestUnread: saves.slice(0, 2),
				oldestUnread: [],
			},
			"0",
		);
	expect(queue(1).recent).toHaveLength(0);
	expect(queue(5).recent).toHaveLength(4);
	expect(queue(6).upNext.map((a) => a.id)).toEqual(["1"]);
	expect(queue(6).recent.map((a) => a.id)).toEqual(["2", "3", "4", "5"]);
});
