import { ArchiveActionsCell } from "#/components/archive/archive-actions-cell";
import { ArchiveActionsContext } from "#/components/archive/archive-actions-context";
import { sampleArticle } from "#/stories/fixtures";
import { archiveActions } from "#/stories/helpers";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Library/Actions cell",
	component: ArchiveActionsCell,
	args: { row: { original: sampleArticle } },
	decorators: [
		(Story) => (
			<ArchiveActionsContext.Provider value={archiveActions}>
				<div className="group flex gap-2 [&>div]:opacity-100">
					<Story />
				</div>
			</ArchiveActionsContext.Provider>
		),
	],
});

export const Default = meta.story();
