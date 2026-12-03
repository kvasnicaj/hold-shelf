import { DocumentationSection } from "#/components/documentation/documentation-section";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Documentation/Section",
	component: DocumentationSection,
	args: {
		title: "Authentication",
		description: "Use a personal access token to access your library.",
		children: (
			<p className="text-sm">Create and revoke your token in Settings.</p>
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
