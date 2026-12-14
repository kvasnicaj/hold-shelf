import { BookOpen } from "@phosphor-icons/react";
import { NavLink } from "#/components/layout/nav-link";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Layout/Navigation link",
	component: NavLink,
	args: {
		href: "/app/articles",
		icon: BookOpen,
		label: "Unread",
		isActive: false,
		badge: 12,
		shortcutKey: "u",
	},
	decorators: [
		(Story) => (
			<div className="w-56 bg-sidebar p-2">
				<Story />
			</div>
		),
	],
});

export const Default = meta.story();
export const Active = meta.story({ args: { isActive: true } });
export const WithoutCount = meta.story({ args: { badge: undefined } });
