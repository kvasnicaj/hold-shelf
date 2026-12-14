import { TagLabel } from "#/components/tags/tag-label";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Tags/Label",
	component: TagLabel,
	args: { name: "Design" },
});

export const Default = meta.story();
export const LongName = meta.story({
	args: { name: "A longer reading category with several words" },
});
