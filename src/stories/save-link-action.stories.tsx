import { SaveLinkAction } from "#/components/layout/save-link-action";
import { Button } from "#/components/ui/button";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Layout/Save link action",
	component: SaveLinkAction,
	args: { children: <Button>Save a link</Button> },
});

export const Default = meta.story();
