import { DesktopSidebarShell } from "#/components/ui/desktop-sidebar-shell";
import { SidebarInset, SidebarProvider } from "#/components/ui/sidebar";
import { StorySidebarContent } from "#/stories/story-sidebar-content";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "UI/Desktop Sidebar Shell",
	component: DesktopSidebarShell,
	args: {
		side: "left",
		variant: "sidebar",
		collapsible: "icon",
		state: "expanded",
		children: <StorySidebarContent />,
	},
	parameters: { layout: "fullscreen" },
	tags: ["!autodocs"],
	decorators: [
		(Story) => (
			<SidebarProvider>
				<Story />
				<SidebarInset>
					<p className="p-8 text-sm">Desktop sidebar content</p>
				</SidebarInset>
			</SidebarProvider>
		),
	],
});

export const Expanded = meta.story();
export const Collapsed = meta.story({ args: { state: "collapsed" } });
export const Floating = meta.story({ args: { variant: "floating" } });
