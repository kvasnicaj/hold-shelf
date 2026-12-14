import { Badge } from "#/components/ui/badge";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "UI/Badge",
	component: Badge,
	args: { children: "Design", variant: "secondary" },
	argTypes: {
		variant: {
			control: "select",
			options: [
				"default",
				"secondary",
				"outline",
				"destructive",
				"ghost",
				"link",
			],
		},
	},
});

export const Secondary = meta.story();
export const Primary = meta.story({
	args: { variant: "default", children: "Unread" },
});
export const Outline = meta.story({ args: { variant: "outline" } });
export const Destructive = meta.story({
	args: { variant: "destructive", children: "Unavailable" },
});
export const Ghost = meta.story({ args: { variant: "ghost" } });
export const Link = meta.story({ args: { variant: "link" } });
