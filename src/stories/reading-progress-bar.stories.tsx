import { ReadingProgressBar } from "#/components/articles/reading-progress-bar";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Articles/Reading progress",
	component: ReadingProgressBar,
	args: { percent: 42, className: "w-80 max-w-full" },
	argTypes: {
		percent: { control: { type: "range", min: 0, max: 100, step: 1 } },
	},
});

export const InProgress = meta.story();
export const NotStarted = meta.story({ args: { percent: 0 } });
export const Finished = meta.story({ args: { percent: 100 } });
