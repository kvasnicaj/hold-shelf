import { ShortcutKeys } from "#/components/shortcuts/shortcut-keys";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Shortcuts/Keys",
	component: ShortcutKeys,
	args: { keys: ["G", "H"] },
});

export const Sequence = meta.story();
export const Single = meta.story({ args: { keys: ["S"] } });
export const QuestionMark = meta.story({ args: { keys: ["?"] } });
