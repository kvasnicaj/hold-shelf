import { Button } from "#/components/ui/button";
import {
	Popover,
	PopoverAnchor,
	PopoverContent,
	PopoverDescription,
	PopoverHeader,
	PopoverTitle,
	PopoverTrigger,
} from "#/components/ui/popover";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "UI/Popover",
	parameters: { docs: { story: { inline: false, height: "480px" } } },
	component: Popover,
	args: { defaultOpen: false },
	render: (args) => (
		<Popover {...args}>
			<PopoverAnchor asChild>
				<span>
					<PopoverTrigger asChild>
						<Button variant="outline">Reading details</Button>
					</PopoverTrigger>
				</span>
			</PopoverAnchor>
			<PopoverContent aria-label="Reading details">
				<PopoverHeader>
					<PopoverTitle>Reading position</PopoverTitle>
					<PopoverDescription>
						42% complete. Your place is saved automatically.
					</PopoverDescription>
				</PopoverHeader>
			</PopoverContent>
		</Popover>
	),
});

export const Closed = meta.story();
export const Open = meta.story({ args: { defaultOpen: true } });
