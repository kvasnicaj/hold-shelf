import { fn } from "storybook/test";
import { BulkActionsPanel } from "#/components/articles/bulk-actions-panel";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Articles/Bulk actions",
	component: BulkActionsPanel,
	args: {
		count: 3,
		onMarkRead: fn(),
		onMarkUnread: fn(),
		onDelete: fn(),
		onClear: fn(),
	},
	parameters: {
		layout: "fullscreen",
		docs: { story: { inline: false, height: "300px" } },
	},
});

export const Multiple = meta.story();
export const Single = meta.story({ args: { count: 1 } });
export const Phone = meta.story({
	globals: { viewport: { value: "phone", isRotated: false } },
});
