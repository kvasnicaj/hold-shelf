import { PublicSection } from "#/components/public/public-section";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Public/Section",
	component: PublicSection,
	args: {
		title: "Read at your own pace",
		children: (
			<p>
				Your saved text and reading position stay with each article, ready
				whenever you return.
			</p>
		),
	},
	decorators: [
		(Story) => (
			<div className="w-[min(48rem,calc(100vw-2rem))] space-y-4">
				<Story />
			</div>
		),
	],
});

export const Default = meta.story();
