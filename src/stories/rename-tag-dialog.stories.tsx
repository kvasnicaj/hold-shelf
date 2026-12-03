import { fn } from "storybook/test";
import { RenameTagDialog } from "#/components/tags/rename-tag-dialog";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Tags/Rename dialog",
	component: RenameTagDialog,
	args: { tagName: "Design", onRename: fn(async () => {}) },
});

export const Default = meta.story();
export const ErrorOnRename = meta.story({
	args: {
		onRename: fn(async () => {
			throw new Error("The tag could not be renamed.");
		}),
	},
});
