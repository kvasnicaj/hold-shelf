import { LibraryBackupCard } from "#/components/library/library-backup-card";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Settings/Library backup",
	component: LibraryBackupCard,
	tags: ["!autodocs"],
	decorators: [
		(Story) => (
			<div className="w-[min(48rem,calc(100vw-2rem))] space-y-4">
				<Story />
			</div>
		),
	],
});

export const Default = meta.story();
