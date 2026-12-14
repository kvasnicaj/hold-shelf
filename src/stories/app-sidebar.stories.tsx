import { AppSidebar } from "#/components/layout/app-sidebar";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Layout/App sidebar",
	component: AppSidebar,
	parameters: { routePath: "/app/articles" },
	tags: ["!autodocs"],
	decorators: [
		(Story) => (
			<div className="flex h-[min(48rem,100vh)] w-56">
				<Story />
			</div>
		),
	],
});

export const Unread = meta.story();
export const ActiveTag = meta.story({
	parameters: { routePath: "/app/tags?tag=design" },
});
export const EmptyLibrary = meta.story({
	parameters: { mockScenario: "empty" },
});
