import { fn } from "storybook/test";
import { ShareTagDialog } from "#/components/tags/share-tag-dialog";
import { sampleShare } from "#/stories/fixtures";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Tags/Sharing dialog",
	component: ShareTagDialog,
	args: {
		tagId: "design",
		tagName: "Design",
		initialShare: null,
		onShareChange: fn(),
	},
	tags: ["!autodocs"],
});

export const Private = meta.story();
export const Shared = meta.story({
	args: { initialShare: sampleShare },
	parameters: { mockScenario: "token" },
});
export const Failure = meta.story({ parameters: { mockScenario: "error" } });
