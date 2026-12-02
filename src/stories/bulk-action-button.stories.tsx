import { Check } from "@phosphor-icons/react";
import { fn } from "storybook/test";
import { BulkActionButton } from "#/components/articles/bulk-action-button";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Articles/Bulk action button",
	component: BulkActionButton,
	args: { icon: Check, label: "Mark read", onClick: fn() },
	decorators: [
		(Story) => (
			<div className="rounded-lg bg-inverse p-3 text-inverse-foreground">
				<Story />
			</div>
		),
	],
});

export const WithLabel = meta.story();
export const IconOnly = meta.story({ args: { showLabel: false } });
