import { DeleteAccountCard } from "#/components/settings/delete-account-card";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Settings/Delete account",
	component: DeleteAccountCard,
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
