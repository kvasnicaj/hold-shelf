import { CliDocsPage } from "#/components/cli-docs/cli-docs-page";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Pages/CLI docs",
	component: CliDocsPage,
	parameters: { layout: "fullscreen" },
	tags: ["!autodocs"],
});

export const Default = meta.story();
export const Phone = meta.story({
	globals: { viewport: { value: "phone", isRotated: false } },
});
