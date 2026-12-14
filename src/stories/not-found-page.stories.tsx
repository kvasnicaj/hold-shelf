import { NotFoundPage } from "#/components/layout/not-found-page";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Pages/Not found",
	component: NotFoundPage,
	parameters: { layout: "fullscreen" },
	tags: ["!autodocs"],
});

export const Default = meta.story();
export const Phone = meta.story({
	globals: { viewport: { value: "phone", isRotated: false } },
});
