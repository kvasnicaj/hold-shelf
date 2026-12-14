import { EmptyLibraryCta } from "#/components/home/empty-library-cta";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Home/Empty library",
	component: EmptyLibraryCta,
	decorators: [
		(Story) => (
			<div className="w-[min(48rem,calc(100vw-2rem))] space-y-4">
				<Story />
			</div>
		),
	],
});

export const Default = meta.story();
