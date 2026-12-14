import { fn } from "storybook/test";
import { ArchiveMobileRow } from "#/components/archive/archive-mobile-row";
import { sampleArticle, sampleArticles } from "#/stories/fixtures";
import { archiveActions } from "#/stories/helpers";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Library/Mobile row",
	component: ArchiveMobileRow,
	args: {
		...archiveActions,
		article: sampleArticle,
		isSelected: false,
		selectionMode: false,
		onSelectedChange: fn(),
	},
	decorators: [
		(Story) => (
			<div className="w-[min(24rem,calc(100vw-2rem))] space-y-4">
				<Story />
			</div>
		),
	],
});

export const Unread = meta.story();
export const Selected = meta.story({
	args: { isSelected: true, selectionMode: true },
});
export const Read = meta.story({ args: { article: sampleArticles[1] } });
