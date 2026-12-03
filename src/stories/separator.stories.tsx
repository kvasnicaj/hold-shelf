import { Separator } from "#/components/ui/separator";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "UI/Separator",
	component: Separator,
	args: { decorative: true },
	render: (args) => (
		<div className="flex h-12 w-64 items-center justify-around gap-4">
			<span>Library</span>
			<Separator {...args} />
			<span>Tags</span>
		</div>
	),
});

export const Vertical = meta.story({ args: { orientation: "vertical" } });
export const Horizontal = meta.story({
	render: (args) => (
		<div className="w-64 space-y-3">
			<p>Library</p>
			<Separator {...args} />
			<p>Tags</p>
		</div>
	),
});
