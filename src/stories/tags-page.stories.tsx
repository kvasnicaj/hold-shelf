import { TagsPage } from "#/components/tags/tags-page";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Pages/Tags",
	component: TagsPage,
	parameters: { layout: "fullscreen", routePath: "/app/tags" },
	tags: ["!autodocs"],
	decorators: [
		(Story) => (
			<div className="mx-auto w-full max-w-6xl p-4 sm:p-8">
				<Story />
			</div>
		),
	],
});

export const Default = meta.story();
export const Empty = meta.story({ parameters: { mockScenario: "empty" } });
export const SelectedTag = meta.story({
	parameters: { routePath: "/app/tags?tag=design" },
});
export const Phone = meta.story({
	globals: { viewport: { value: "phone", isRotated: false } },
});
