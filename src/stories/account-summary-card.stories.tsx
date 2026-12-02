import { AccountSummaryCard } from "#/components/settings/account-summary-card";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Settings/Account",
	component: AccountSummaryCard,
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
export const SignedOut = meta.story({
	parameters: { mockScenario: "signed-out" },
});
