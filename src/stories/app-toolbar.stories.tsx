import { AppToolbar } from "#/components/layout/app-toolbar";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Layout/Account toolbar",
	component: AppToolbar,
	parameters: { layout: "fullscreen", routePath: "/app/articles" },
	tags: ["!autodocs"],
});

export const Phone = meta.story({
	globals: { viewport: { value: "phone", isRotated: false } },
});
