import { AppBrandMark } from "#/components/layout/app-brand-mark";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Layout/Mobile brand mark",
	component: AppBrandMark,
	parameters: { layout: "fullscreen", routePath: "/app/articles" },
	tags: ["!autodocs"],
});

export const Phone = meta.story({
	globals: { viewport: { value: "phone", isRotated: false } },
});
