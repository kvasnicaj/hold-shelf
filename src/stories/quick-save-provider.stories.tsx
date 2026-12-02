import { QuickSaveProvider } from "#/components/quick-save/quick-save-provider";
import { StoryProviderDemo } from "#/stories/story-provider-demo";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Save/Provider",
	component: QuickSaveProvider,
	args: { children: null },
	parameters: { layout: "fullscreen", appShell: true },
	tags: ["!autodocs"],
	render: () => <StoryProviderDemo action="save" />,
});

export const Default = meta.story();
