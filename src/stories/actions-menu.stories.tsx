import { fn } from "storybook/test";
import { ActionsMenu } from "#/components/layout/actions-menu";
import { DropdownMenuItem } from "#/components/ui/dropdown-menu";
import { sampleArticle } from "#/stories/fixtures";
import { articleActions } from "#/stories/helpers";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Layout/Actions menu",
	component: ActionsMenu,
	args: {
		label: "Article actions",
		children: (
			<>
				<DropdownMenuItem onSelect={fn()}>Mark as read</DropdownMenuItem>
				<DropdownMenuItem onSelect={fn()}>Add to favorites</DropdownMenuItem>
			</>
		),
		footer: <DropdownMenuItem onSelect={fn()}>Move to Trash</DropdownMenuItem>,
	},
});

export const Default = meta.story();
export const WithTagPicker = meta.story({
	args: {
		tagPicker: {
			...articleActions,
			selectedTagIds: ["design"],
			articleIds: [sampleArticle.id],
		},
	},
});
