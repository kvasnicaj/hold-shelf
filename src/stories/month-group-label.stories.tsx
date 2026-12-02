import { MonthGroupLabel } from "#/components/archive/month-group-label";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Library/Month label",
	component: MonthGroupLabel,
	args: { label: "October 2026", count: 12 },
});

export const Default = meta.story();
