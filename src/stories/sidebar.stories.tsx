import {
	Sidebar,
	SidebarInset,
	SidebarProvider,
	SidebarRail,
	SidebarTrigger,
} from "#/components/ui/sidebar";
import { StorySidebarContent } from "#/stories/story-sidebar-content";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "UI/Sidebar",
	component: Sidebar,
	args: { collapsible: "icon" },
	parameters: { layout: "fullscreen" },
	tags: ["!autodocs"],
	render: (args) => (
		<SidebarProvider>
			<Sidebar {...args}>
				<StorySidebarContent />
				<SidebarRail />
			</Sidebar>
			<SidebarInset>
				<div className="flex items-center gap-3 border-b p-4">
					<SidebarTrigger />
					<span className="text-sm">Your library</span>
				</div>
				<p className="p-6 text-sm text-muted-foreground">
					Use the toggle to collapse or expand the sidebar.
				</p>
			</SidebarInset>
		</SidebarProvider>
	),
});

export const Expanded = meta.story();
export const Floating = meta.story({ args: { variant: "floating" } });
export const Inset = meta.story({ args: { variant: "inset" } });
export const Right = meta.story({ args: { side: "right" } });
export const Static = meta.story({ args: { collapsible: "none" } });
export const Loading = meta.story({
	render: (args) => (
		<SidebarProvider>
			<Sidebar {...args}>
				<StorySidebarContent loading />
			</Sidebar>
			<SidebarInset>
				<SidebarTrigger />
			</SidebarInset>
		</SidebarProvider>
	),
});
export const Phone = meta.story({
	globals: { viewport: { value: "phone", isRotated: false } },
});
