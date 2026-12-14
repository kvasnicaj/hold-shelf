import { fn } from "storybook/test";
import { ReaderCloseButton } from "#/components/article-reader/reader-close-button";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Reader/Close button",
	component: ReaderCloseButton,
	args: { onClick: fn() },
});

export const Default = meta.story();
