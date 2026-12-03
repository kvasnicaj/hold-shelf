import { Button } from "#/components/ui/button";
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "#/components/ui/tooltip";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "UI/Tooltip",
	parameters: { docs: { story: { inline: false, height: "480px" } } },
	component: Tooltip,
	args: { defaultOpen: false },
	render: (args) => (
		<Tooltip {...args}>
			<TooltipTrigger asChild>
				<Button variant="outline">Save a link</Button>
			</TooltipTrigger>
			<TooltipContent>Save a link (S)</TooltipContent>
		</Tooltip>
	),
});

export const OnHover = meta.story();
export const Open = meta.story({ args: { defaultOpen: true } });
