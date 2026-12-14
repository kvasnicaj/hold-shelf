import { Input } from "#/components/ui/input";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "UI/Input",
	component: Input,
	args: {
		type: "url",
		placeholder: "Paste a link to save",
		"aria-label": "Article URL",
		className: "w-80 max-w-full",
	},
});

export const Empty = meta.story();
export const Filled = meta.story({
	args: { defaultValue: "https://example.com/article" },
});
export const Invalid = meta.story({
	args: { "aria-invalid": true, defaultValue: "not a link" },
});
export const Disabled = meta.story({ args: { disabled: true } });
