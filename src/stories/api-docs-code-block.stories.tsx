import { ApiDocsCodeBlock } from "#/components/api-docs/api-docs-code-block";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Documentation/Code block",
	component: ApiDocsCodeBlock,
	args: {
		label: "Example response",
		code: JSON.stringify(
			{ items: [{ id: "article-1", title: "A good read" }], total: 1 },
			null,
			2,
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
