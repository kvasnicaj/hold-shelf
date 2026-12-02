import { fn } from "storybook/test";
import { TrashDeleteDialog } from "#/components/library/trash-delete-dialog";
import { Button } from "#/components/ui/button";
import { sampleArticle } from "#/stories/fixtures";
import { useStoryState } from "#/stories/use-story-state";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Library/Delete confirmation",
	component: TrashDeleteDialog,
	args: {
		open: true,
		all: false,
		articleTitle: sampleArticle.title ?? "Article",
		pending: false,
		error: null,
		onClose: fn(),
		onConfirm: fn(),
	},
	parameters: { docs: { story: { inline: false, height: "480px" } } },
	render: function Render(initialArgs) {
		const [args, updateArgs] = useStoryState(initialArgs);
		return (
			<>
				<Button variant="outline" onClick={() => updateArgs({ open: true })}>
					Open confirmation
				</Button>
				<TrashDeleteDialog
					{...args}
					onClose={() => {
						args.onClose();
						updateArgs({ open: false });
					}}
				/>
			</>
		);
	},
});

export const OneArticle = meta.story();
export const EmptyTrash = meta.story({ args: { all: true } });
export const Pending = meta.story({ args: { pending: true } });
export const Failure = meta.story({
	args: { error: "Could not delete these articles. Please try again." },
});
