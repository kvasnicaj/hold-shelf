import { SidebarUserMenu } from "#/components/layout/sidebar-user-menu";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Layout/Sidebar account menu",
	component: SidebarUserMenu,
	tags: ["!autodocs"],
	decorators: [
		(Story) => (
			<div className="w-56 bg-sidebar p-2">
				<Story />
			</div>
		),
	],
});

export const SignedIn = meta.story();
export const SignedOut = meta.story({
	parameters: { mockScenario: "signed-out" },
});
