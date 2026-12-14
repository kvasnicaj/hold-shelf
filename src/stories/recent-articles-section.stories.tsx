import { RecentArticlesSection } from "#/components/home/recent-articles-section";
import { sampleContinueReading, sampleRecent } from "#/stories/fixtures";
import { articleActions } from "#/stories/helpers";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Home/Recent articles",
	component: RecentArticlesSection,
	args: {
		...sampleRecent,
		leadId: sampleContinueReading[0].id,
		availableTags: articleActions.availableTags,
	},
	decorators: [
		(Story) => (
			<div className="w-[min(50rem,calc(100vw-2rem))]">
				<Story />
			</div>
		),
	],
});

export const Populated = meta.story();
export const Empty = meta.story({
	args: {
		newestUnread: [],
		leadId: undefined,
		recentlySaved: [],
		oldestUnread: [],
	},
});
