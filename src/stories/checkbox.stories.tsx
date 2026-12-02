import { fn } from "storybook/test";
import { Checkbox } from "#/components/ui/checkbox";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "UI/Checkbox",
	component: Checkbox,
	args: { "aria-label": "Select article", onCheckedChange: fn() },
});

export const Unchecked = meta.story();
export const Checked = meta.story({ args: { defaultChecked: true } });
export const Indeterminate = meta.story({ args: { checked: "indeterminate" } });
export const Disabled = meta.story({ args: { disabled: true } });
