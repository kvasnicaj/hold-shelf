import { fn } from "storybook/test";
import { TagHeadingActions } from "#/components/tags/tag-heading-actions";
import { sampleShare } from "#/stories/fixtures";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Tags/Heading actions",
	component: TagHeadingActions,
	args: {
		tagId: "design",
		tagName: "Design",
		initialShare: null,
		onRename: fn(async () => {}),
		onDelete: fn(async () => {}),
	},
});

export const Private = meta.story();
export const Shared = meta.story({
	args: { initialShare: sampleShare },
	parameters: { mockScenario: "token" },
});
export const WithBack = meta.story({ args: { showBack: true, onBack: fn() } });
