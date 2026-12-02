import { Plus } from "@phosphor-icons/react";
import { fn } from "storybook/test";
import { Button } from "#/components/ui/button";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "UI/Button",
	component: Button,
	args: { children: "Save a link", onClick: fn() },
	argTypes: {
		variant: {
			control: "select",
			options: [
				"default",
				"secondary",
				"outline",
				"ghost",
				"link",
				"destructive",
				"destructive-outline",
			],
		},
		size: {
			control: "select",
			options: [
				"default",
				"xs",
				"sm",
				"lg",
				"icon",
				"icon-xs",
				"icon-sm",
				"icon-touch",
				"icon-lg",
			],
		},
	},
});

export const Primary = meta.story();
export const Secondary = meta.story({ args: { variant: "secondary" } });
export const Outline = meta.story({ args: { variant: "outline" } });
export const Ghost = meta.story({ args: { variant: "ghost" } });
export const Link = meta.story({
	args: { variant: "link", children: "Open original" },
});
export const Destructive = meta.story({
	args: { variant: "destructive", children: "Delete forever" },
});
export const Sizes = meta.story({
	render: (args) => (
		<div className="flex flex-wrap items-center gap-3">
			{(["xs", "sm", "default", "lg"] as const).map((size) => (
				<Button {...args} key={size} size={size}>
					{size}
				</Button>
			))}
		</div>
	),
});
export const DeleteForever = meta.story({
	args: { variant: "destructive-outline", children: "Delete forever" },
});
export const Disabled = meta.story({ args: { disabled: true } });
export const WithIcon = meta.story({
	args: {
		children: (
			<>
				<Plus />
				Save a link
			</>
		),
	},
});
export const IconTouch = meta.story({
	args: { size: "icon-touch", "aria-label": "Save a link", children: <Plus /> },
});
