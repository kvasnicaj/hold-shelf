import { ApiDocsFieldList } from "#/components/api-docs/api-docs-field-list";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Documentation/Fields",
	component: ApiDocsFieldList,
	args: {
		title: "Query parameters",
		fields: [
			{
				name: "q",
				type: "string",
				description: "Search article titles and saved text.",
			},
			{
				name: "page",
				type: "number",
				required: true,
				description: "The page of results to return.",
			},
		],
	},
	decorators: [
		(Story) => (
			<div className="w-[min(48rem,calc(100vw-2rem))] space-y-4">
				<Story />
			</div>
		),
	],
});

export const Populated = meta.story();
export const Empty = meta.story({ args: { fields: [] } });
