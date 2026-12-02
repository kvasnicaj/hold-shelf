import { PublicPageFooter } from "#/components/public/public-page-footer";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Public/Footer",
	component: PublicPageFooter,
	decorators: [
		(Story) => (
			<div className="w-[min(48rem,calc(100vw-2rem))] space-y-4">
				<Story />
			</div>
		),
	],
});

export const Default = meta.story();
