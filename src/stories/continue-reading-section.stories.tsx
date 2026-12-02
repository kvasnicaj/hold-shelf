import { ContinueReadingSection } from "#/components/home/continue-reading-section";
import { sampleContinueReading } from "#/stories/fixtures";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Home/Continue reading",
	component: ContinueReadingSection,
	args: { articles: sampleContinueReading },
	tags: ["!autodocs"],
	decorators: [
		(Story) => (
			<div className="w-[min(48rem,calc(100vw-2rem))] space-y-4">
				<Story />
			</div>
		),
	],
});

export const InProgress = meta.story();
export const Empty = meta.story({
	args: { articles: [] },
	parameters: { mockScenario: "empty" },
});
