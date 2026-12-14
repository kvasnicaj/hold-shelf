import { ColumnNavbar } from "#/components/layout/column-navbar";
import { Button } from "#/components/ui/button";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Layout/Column navbar",
	component: ColumnNavbar,
	args: {
		"aria-label": "Reader navigation",
		left: [
			<Button key="close" variant="ghost" size="sm">
				Close
			</Button>,
		],
		center: [
			<span key="title" className="truncate text-sm">
				Making room for a reading habit
			</span>,
		],
		right: [
			<Button key="more" variant="outline" size="sm">
				Actions
			</Button>,
		],
	},
	decorators: [
		(Story) => (
			<div className="w-[min(48rem,calc(100vw-2rem))] space-y-4">
				<Story />
			</div>
		),
	],
});

export const Desktop = meta.story();
export const Phone = meta.story({
	globals: { viewport: { value: "phone", isRotated: false } },
});
