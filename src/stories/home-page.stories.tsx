import { HomePage } from "#/components/home/home-page";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Pages/Home",
	component: HomePage,
	parameters: { layout: "fullscreen", routePath: "/app/home" },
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
export const Phone = meta.story({
	globals: { viewport: { value: "phone", isRotated: false } },
});
