import { HomeStatsSection } from "#/components/home/home-stats-section";
import { sampleStats } from "#/stories/fixtures";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Home/Stats",
	component: HomeStatsSection,
	args: { stats: sampleStats },
	decorators: [
		(Story) => (
			<div className="w-[min(48rem,calc(100vw-2rem))] space-y-4">
				<Story />
			</div>
		),
	],
});

export const Populated = meta.story();
export const Empty = meta.story({
	args: { stats: { total: 0, unread: 0, savedThisWeek: 0, readThisWeek: 0 } },
});
