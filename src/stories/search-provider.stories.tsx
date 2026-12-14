import { SearchProvider } from "#/components/search/search-provider";
import { StoryProviderDemo } from "#/stories/story-provider-demo";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Search/Provider",
	component: SearchProvider,
	args: { children: null },
	parameters: { layout: "fullscreen", appShell: true },
	tags: ["!autodocs"],
	render: () => <StoryProviderDemo action="search" />,
});

export const Default = meta.story();
