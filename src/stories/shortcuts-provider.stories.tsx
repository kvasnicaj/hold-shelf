import { ShortcutsProvider } from "#/components/shortcuts/shortcuts-provider";
import { StoryProviderDemo } from "#/stories/story-provider-demo";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Shortcuts/Provider",
	component: ShortcutsProvider,
	args: { children: null },
	parameters: { layout: "fullscreen", appShell: true },
	tags: ["!autodocs"],
	render: () => <StoryProviderDemo action="shortcuts" />,
});

export const Default = meta.story();
