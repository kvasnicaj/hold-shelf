import { Button } from "#/components/ui/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "#/components/ui/dialog";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "UI/Dialog",
	parameters: { docs: { story: { inline: false, height: "480px" } } },
	component: Dialog,
	args: { defaultOpen: false },
	render: (args) => (
		<Dialog {...args}>
			<DialogTrigger asChild>
				<Button variant="outline">Open dialog</Button>
			</DialogTrigger>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Save this article?</DialogTitle>
					<DialogDescription>
						The article will be added to your Unread shelf.
					</DialogDescription>
				</DialogHeader>
				<DialogFooter>
					<DialogClose asChild>
						<Button variant="outline">Cancel</Button>
					</DialogClose>
					<DialogClose asChild>
						<Button>Save article</Button>
					</DialogClose>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	),
});

export const Closed = meta.story();
export const Open = meta.story({ args: { defaultOpen: true } });
