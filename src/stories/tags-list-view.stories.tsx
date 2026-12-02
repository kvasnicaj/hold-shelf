import { fn } from "storybook/test";
import { TagsListView } from "#/components/tags/tags-list-view";
import { sampleTags } from "#/stories/fixtures";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Tags/List",
	component: TagsListView,
	args: {
		filteredTags: sampleTags,
		filter: "",
		onSelectTag: fn(),
		onRename: fn(async () => {}),
		onDelete: fn(async () => {}),
	},
	decorators: [
		(Story) => (
			<div className="w-[min(24rem,calc(100vw-2rem))] space-y-4">
				<Story />
			</div>
		),
	],
});

export const Populated = meta.story();
export const Selected = meta.story({ args: { activeTagId: "design" } });
export const Empty = meta.story({ args: { filteredTags: [] } });
export const NoMatches = meta.story({
	args: { filteredTags: [], filter: "missing" },
});
