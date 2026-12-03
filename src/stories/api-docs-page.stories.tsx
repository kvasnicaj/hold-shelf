import { ApiDocsPage } from "#/components/api-docs/api-docs-page";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Pages/API docs",
	component: ApiDocsPage,
	parameters: { layout: "fullscreen" },
	tags: ["!autodocs"],
});

export const Default = meta.story();
export const Phone = meta.story({
	globals: { viewport: { value: "phone", isRotated: false } },
});
