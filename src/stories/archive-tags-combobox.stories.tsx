import { fn } from "storybook/test";
import { ArchiveTagsCombobox } from "#/components/archive/archive-tags-combobox";
import { sampleTags } from "#/stories/fixtures";
import { useStoryState } from "#/stories/use-story-state";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Library/Tags combobox",
	component: ArchiveTagsCombobox,
	args: { tags: sampleTags, selectedTagIds: [], onChange: fn() },
	render: function Render(initialArgs) {
		const [args, updateArgs] = useStoryState(initialArgs);
		return (
			<ArchiveTagsCombobox
				{...args}
				onChange={(selectedTagIds) => {
					args.onChange(selectedTagIds);
					updateArgs({ selectedTagIds });
				}}
			/>
		);
	},
});

export const AllTags = meta.story();
export const Selected = meta.story({
	args: { selectedTagIds: ["design", "engineering"] },
});
export const NoTags = meta.story({ args: { tags: [] } });
