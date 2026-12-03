import { RecentArticlesSection } from "#/components/home/recent-articles-section";
import {
	sampleContinueReading,
	sampleRecent,
	sampleStats,
} from "#/stories/fixtures";
import { articleActions } from "#/stories/helpers";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Home/Recent articles",
	component: RecentArticlesSection,
	args: {
		...sampleRecent,
		unreadCount: sampleStats.unread,
		inProgress: sampleContinueReading,
		availableTags: articleActions.availableTags,
		onAddTag: articleActions.onAddTag,
		onRemoveTag: articleActions.onRemoveTag,
		onCreateTag: articleActions.onCreateTag,
		onOpenArticle: articleActions.onOpenArticle,
	},
	decorators: [
		(Story) => (
			<div className="w-[min(72rem,calc(100vw-2rem))]">
				<Story />
			</div>
		),
	],
});

export const Populated = meta.story();
export const Empty = meta.story({
	args: {
		latestUnread: [],
		unreadCount: 0,
		inProgress: [],
		recentlySaved: [],
		recentlyFavorite: [],
		oldestUnread: [],
	},
});
