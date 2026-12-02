import { ReaderBody } from "#/components/article-reader/reader-body";
import { sampleReader, sampleSettings } from "#/stories/fixtures";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Reader/Body",
	component: ReaderBody,
	args: { data: sampleReader, settings: sampleSettings },
	decorators: [
		(Story) => (
			<div className="h-[42rem] w-[min(48rem,calc(100vw-2rem))] overflow-hidden border bg-card">
				<Story />
			</div>
		),
	],
});

export const Serif = meta.story();
export const Sans = meta.story({
	args: { settings: { ...sampleSettings, font: "sans", fontSize: 21 } },
});
export const Unavailable = meta.story({
	args: {
		data: {
			...sampleReader,
			content: {
				status: "unavailable",
				reason: "The original article could not be read.",
			},
		},
	},
});
