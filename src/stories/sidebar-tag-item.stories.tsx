import { fn } from "storybook/test";
import { SidebarTagItem } from "#/components/layout/sidebar-tag-item";
import { sampleTags } from "#/stories/fixtures";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Layout/Sidebar tag",
	component: SidebarTagItem,
	args: {
		tag: sampleTags[0],
		isActive: false,
		onRename: fn(async () => {}),
		onDelete: fn(async () => {}),
	},
	decorators: [
		(Story) => (
			<div className="w-56 bg-sidebar p-2">
				<Story />
			</div>
		),
	],
});

export const Default = meta.story();
export const Active = meta.story({ args: { isActive: true } });
export const LongName = meta.story({
	args: {
		tag: {
			...sampleTags[0],
			name: "Notes on reading and designing thoughtful software",
		},
	},
});
