import { TopBar } from "#/components/layout/top-bar";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Layout/Top bar",
	component: TopBar,
	parameters: { layout: "fullscreen", routePath: "/app/articles" },
	tags: ["!autodocs"],
});

export const Phone = meta.story({
	globals: { viewport: { value: "phone", isRotated: false } },
});
