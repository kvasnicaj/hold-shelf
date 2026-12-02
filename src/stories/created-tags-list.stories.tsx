import { CreatedTagsList } from "#/components/tags/created-tags-list";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Tags/Created tags",
	component: CreatedTagsList,
	args: { created: ["Design", "Engineering", "Weekend reads"] },
});

export const Several = meta.story();
export const Single = meta.story({ args: { created: ["Design"] } });
export const Empty = meta.story({ args: { created: [] } });
