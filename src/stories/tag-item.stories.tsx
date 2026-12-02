import { fn } from "storybook/test";
import { TagItem } from "#/components/tags/tag-item";
import { sampleTags } from "#/stories/fixtures";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Tags/List item",
	component: TagItem,
	args: {
		tag: sampleTags[0],
		isActive: false,
		onSelect: fn(),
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

export const Default = meta.story();
export const Active = meta.story({ args: { isActive: true } });
export const EmptyTag = meta.story({
	args: { tag: { ...sampleTags[0], articleCount: 0 } },
});
