import { fn } from "storybook/test";
import { Switch } from "#/components/ui/switch";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "UI/Switch",
	component: Switch,
	args: { "aria-label": "Remember reading position", onCheckedChange: fn() },
});

export const Off = meta.story();
export const On = meta.story({ args: { defaultChecked: true } });
export const Disabled = meta.story({ args: { disabled: true } });
