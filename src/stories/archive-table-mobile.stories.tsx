import { fn } from "storybook/test";
import { ArchiveTableMobile } from "#/components/archive/archive-table-mobile";
import { sampleArticles } from "#/stories/fixtures";
import { archiveActions } from "#/stories/helpers";
import { useStoryState } from "#/stories/use-story-state";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Library/Mobile table",
	component: ArchiveTableMobile,
	args: {
		...archiveActions,
		articles: sampleArticles,
		rowSelection: {},
		onRowSelectionChange: fn(),
		groupedByMonth: true,
	},
	render: function Render(initialArgs) {
		const [args, updateArgs] = useStoryState(initialArgs);
		return (
			<ArchiveTableMobile
				{...args}
				onRowSelectionChange={(next) => {
					const rowSelection =
						typeof next === "function" ? next(args.rowSelection) : next;
					updateArgs({ rowSelection });
					args.onRowSelectionChange(next);
				}}
			/>
		);
	},
	decorators: [
		(Story) => (
			<div className="w-[min(24rem,calc(100vw-2rem))] space-y-4">
				<Story />
			</div>
		),
	],
});

export const Grouped = meta.story();
export const Ungrouped = meta.story({ args: { groupedByMonth: false } });
export const Selected = meta.story({
	args: { rowSelection: { "article-1": true } },
});
export const Empty = meta.story({ args: { articles: [] } });
