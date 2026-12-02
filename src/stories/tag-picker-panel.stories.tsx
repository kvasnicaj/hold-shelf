import { TagPickerPanel } from "#/components/tags/tag-picker-panel";
import { useTagPicker } from "#/components/tags/use-tag-picker";
import { Button } from "#/components/ui/button";
import { Popover, PopoverTrigger } from "#/components/ui/popover";
import { sampleArticle } from "#/stories/fixtures";
import { articleActions } from "#/stories/helpers";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Tags/Picker panel",
	render: function Render() {
		const picker = useTagPicker({
			...articleActions,
			selectedTagIds: ["design"],
			articleIds: [sampleArticle.id],
		});
		return (
			<Popover open={picker.open} onOpenChange={picker.changeOpen}>
				<PopoverTrigger asChild>
					<Button variant="outline">Choose article tags</Button>
				</PopoverTrigger>
				<TagPickerPanel picker={picker} title="Article tags" />
			</Popover>
		);
	},
});

export const Default = meta.story();
