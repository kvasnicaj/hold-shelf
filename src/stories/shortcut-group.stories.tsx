import { NAVIGATION_SHORTCUTS } from "#/components/shortcuts/helpers";
import { ShortcutGroup } from "#/components/shortcuts/shortcut-group";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Shortcuts/Group",
	component: ShortcutGroup,
	args: { title: "Navigation", shortcuts: NAVIGATION_SHORTCUTS },
	decorators: [
		(Story) => (
			<div className="w-[min(24rem,calc(100vw-2rem))] space-y-4">
				<Story />
			</div>
		),
	],
});

export const Default = meta.story();
