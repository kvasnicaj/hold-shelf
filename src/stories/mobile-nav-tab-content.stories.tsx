import { BookOpen } from "@phosphor-icons/react";
import { MobileNavTabContent } from "#/components/layout/mobile-nav-tab-content";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Layout/Mobile tab",
	component: MobileNavTabContent,
	args: { icon: BookOpen, label: "Unread" },
	decorators: [
		(Story) => (
			<div className="flex w-20 flex-col items-center gap-1 text-xs">
				<Story />
			</div>
		),
	],
});

export const Default = meta.story();
export const Active = meta.story({ args: { isActive: true } });
export const Primary = meta.story({ args: { primary: true, label: "Save" } });
