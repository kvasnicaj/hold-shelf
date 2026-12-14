import { AddToChromeButton } from "#/components/extension/add-to-chrome-button";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Public/Add to Chrome",
	component: AddToChromeButton,
});

export const Outline = meta.story();
export const Primary = meta.story({ args: { variant: "default" } });
export const Large = meta.story({ args: { size: "lg" } });
