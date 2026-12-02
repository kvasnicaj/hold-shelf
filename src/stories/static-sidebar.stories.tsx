import { SidebarProvider } from "#/components/ui/sidebar";
import { StaticSidebar } from "#/components/ui/static-sidebar";
import { StorySidebarContent } from "#/stories/story-sidebar-content";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "UI/Static Sidebar",
	component: StaticSidebar,
	args: { children: <StorySidebarContent /> },
	parameters: { layout: "fullscreen" },
	tags: ["!autodocs"],
	decorators: [
		(Story) => (
			<SidebarProvider className="min-h-96">
				<Story />
			</SidebarProvider>
		),
	],
});

export const Default = meta.story();
