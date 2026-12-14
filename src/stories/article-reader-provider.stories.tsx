import { ArticleReaderProvider } from "#/components/article-reader/article-reader-provider";
import { StoryProviderDemo } from "#/stories/story-provider-demo";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Reader/Provider",
	component: ArticleReaderProvider,
	args: { children: null },
	parameters: { layout: "fullscreen", appShell: true },
	tags: ["!autodocs"],
	render: () => <StoryProviderDemo action="reader" />,
});

export const Default = meta.story();
