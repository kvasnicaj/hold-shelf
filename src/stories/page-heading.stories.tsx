import { PageHeading } from "#/components/layout/page-heading";
import { Button } from "#/components/ui/button";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Layout/Page heading",
	component: PageHeading,
	args: {
		title: "Unread",
		count: "24 articles",
		description: "Something worth making time for.",
		actions: <Button variant="outline">Save a link</Button>,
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
export const WithoutCount = meta.story({ args: { count: undefined } });
export const TitleOnly = meta.story({
	args: { count: undefined, description: undefined, actions: undefined },
});
