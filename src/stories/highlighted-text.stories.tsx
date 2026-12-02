import { HighlightedText } from "#/components/search/highlighted-text";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Search/Highlighted text",
	component: HighlightedText,
	args: {
		text: "A reading list for your next quiet afternoon",
		query: "reading",
	},
});

export const Match = meta.story();
export const NoMatch = meta.story({ args: { query: "absent" } });
export const CaseInsensitive = meta.story({ args: { query: "READING" } });
