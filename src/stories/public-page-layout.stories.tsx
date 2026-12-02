import { PublicPageHeading } from "#/components/public/public-page-heading";
import { PublicPageLayout } from "#/components/public/public-page-layout";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Public/Layout",
	component: PublicPageLayout,
	args: {
		children: (
			<PublicPageHeading
				title="A shelf for your ideas"
				description="Save something worth returning to."
			/>
		),
	},
	parameters: {
		layout: "fullscreen",
		docs: { story: { inline: false, height: "600px" } },
	},
});

export const Prose = meta.story();
export const Wide = meta.story({ args: { width: "wide" } });
export const Centered = meta.story({ args: { centered: true } });
