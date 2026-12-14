import { SidebarTagsSection } from "#/components/layout/sidebar-tags-section";
import { sampleTags } from "#/stories/fixtures";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Layout/Sidebar tags",
	component: SidebarTagsSection,
	args: { tags: sampleTags, currentPath: "/app/tags", activeTagId: "design" },
	decorators: [
		(Story) => (
			<div className="flex h-96 w-56 flex-col bg-sidebar pl-3">
				<Story />
			</div>
		),
	],
});

export const Populated = meta.story();
export const Empty = meta.story({ args: { tags: [] } });
