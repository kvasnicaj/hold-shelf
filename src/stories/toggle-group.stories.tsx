import { ToggleGroup, ToggleGroupItem } from "#/components/ui/toggle-group";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "UI/Toggle Group",
	component: ToggleGroup,
	args: {
		type: "single",
		defaultValue: "unread",
		"aria-label": "Reading status",
	},
	render: (args) => (
		<ToggleGroup {...args}>
			<ToggleGroupItem value="all">All</ToggleGroupItem>
			<ToggleGroupItem value="unread">Unread</ToggleGroupItem>
			<ToggleGroupItem value="read">Read</ToggleGroupItem>
		</ToggleGroup>
	),
});

export const Single = meta.story();
export const Multiple = meta.story({
	args: { type: "multiple", defaultValue: ["unread", "read"] },
});
export const Disabled = meta.story({ args: { disabled: true } });
