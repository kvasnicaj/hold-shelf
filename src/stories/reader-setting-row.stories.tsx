import { ReaderSettingRow } from "#/components/article-reader/reader-setting-row";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Reader/Setting row",
	component: ReaderSettingRow,
	args: {
		label: "Text size",
		children: <span className="tabular-nums">19 px</span>,
	},
	decorators: [
		(Story) => (
			<div className="w-[min(24rem,calc(100vw-2rem))] space-y-4">
				<Story />
			</div>
		),
	],
});

export const Default = meta.story();
