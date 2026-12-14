import { PublicPageHeading } from "#/components/public/public-page-heading";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Public/Page heading",
	component: PublicPageHeading,
	args: {
		title: "Your next good read is waiting",
		eyebrow: "Hold Shelf",
		description:
			"Save articles, keep your place, and come back when you have time.",
	},
	decorators: [
		(Story) => (
			<div className="w-[min(48rem,calc(100vw-2rem))] space-y-4">
				<Story />
			</div>
		),
	],
});

export const LeftAligned = meta.story();
export const Centered = meta.story({ args: { align: "center" } });
