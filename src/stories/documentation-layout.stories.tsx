import { DocumentationLayout } from "#/components/documentation/documentation-layout";
import { DocumentationSection } from "#/components/documentation/documentation-section";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Documentation/Layout",
	component: DocumentationLayout,
	args: {
		kind: "api",
		title: "Build on your reading library",
		description: "Browse and manage your saved articles from your own tools.",
		children: (
			<DocumentationSection title="Getting started">
				<p className="text-sm">
					Create a personal access token in Settings to connect your own tools.
				</p>
			</DocumentationSection>
		),
	},
	parameters: { layout: "fullscreen" },
	tags: ["!autodocs"],
});

export const Api = meta.story();
export const Cli = meta.story({ args: { kind: "cli" } });
