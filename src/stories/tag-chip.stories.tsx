import { expect, fn, userEvent, waitFor } from "storybook/test";
import { TagChip } from "#/components/tags/tag-chip";
import { useStoryState } from "#/stories/use-story-state";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Tags/Tag chip",
	component: TagChip,
	args: { children: "Design", count: 12, isActive: false, onClick: fn() },
	render: function Render(initialArgs) {
		const [args, updateArgs] = useStoryState(initialArgs);
		return (
			<TagChip
				{...args}
				onClick={() => {
					args.onClick();
					updateArgs({ isActive: !args.isActive });
				}}
			/>
		);
	},
});

export const Default = meta.story({
	play: async ({ canvas }) => {
		const chip = canvas.getByRole("button", { name: /Design/ });
		await expect(chip).toHaveAttribute("aria-pressed", "false");
		await userEvent.click(chip);
		await waitFor(() => expect(chip).toHaveAttribute("aria-pressed", "true"));
		await userEvent.keyboard("{Enter}");
		await waitFor(() => expect(chip).toHaveAttribute("aria-pressed", "false"));
	},
});
export const Active = meta.story({ args: { isActive: true } });
export const WithoutCount = meta.story({ args: { count: undefined } });
