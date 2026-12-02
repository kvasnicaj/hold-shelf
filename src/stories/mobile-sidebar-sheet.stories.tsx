import { fn } from "storybook/test";
import { Button } from "#/components/ui/button";
import { MobileSidebarSheet } from "#/components/ui/mobile-sidebar-sheet";
import { SidebarProvider } from "#/components/ui/sidebar";
import { StorySidebarContent } from "#/stories/story-sidebar-content";
import { useStoryState } from "#/stories/use-story-state";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "UI/Mobile Sidebar Sheet",
	component: MobileSidebarSheet,
	args: {
		side: "left",
		open: true,
		onOpenChange: fn(),
		children: <StorySidebarContent />,
	},
	parameters: { layout: "fullscreen" },
	tags: ["!autodocs"],
	render: function Render(initialArgs) {
		const [args, updateArgs] = useStoryState(initialArgs);
		return (
			<SidebarProvider>
				<Button onClick={() => updateArgs({ open: true })}>Open sidebar</Button>
				<MobileSidebarSheet
					{...args}
					onOpenChange={(open) => {
						args.onOpenChange?.(open);
						updateArgs({ open });
					}}
				/>
			</SidebarProvider>
		);
	},
});

export const Left = meta.story();
export const Right = meta.story({ args: { side: "right" } });
