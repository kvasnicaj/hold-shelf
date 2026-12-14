import { CliCard } from "#/components/settings/cli-card";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Settings/CLI",
	component: CliCard,
	tags: ["!autodocs"],
	decorators: [
		(Story) => (
			<div className="w-[min(48rem,calc(100vw-2rem))] space-y-4">
				<Story />
			</div>
		),
	],
});

export const Default = meta.story();
