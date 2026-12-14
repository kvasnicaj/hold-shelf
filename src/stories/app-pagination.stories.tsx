import { expect, fn, userEvent, waitFor } from "storybook/test";
import { AppPagination } from "#/components/pagination/app-pagination";
import { useStoryState } from "#/stories/use-story-state";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Layout/App pagination",
	component: AppPagination,
	args: { page: 1, totalPages: 12, onPageChange: fn() },
	render: function Render(initialArgs) {
		const [args, updateArgs] = useStoryState(initialArgs);
		return (
			<AppPagination
				{...args}
				onPageChange={(page) => {
					args.onPageChange(page);
					updateArgs({ page });
				}}
			/>
		);
	},
});

export const FirstPage = meta.story({
	play: async ({ canvas, args }) => {
		await userEvent.click(
			canvas.getByRole("link", { name: "Go to next page" }),
		);
		await expect(args.onPageChange).toHaveBeenCalledWith(2);
		await waitFor(() =>
			expect(
				canvas.getByRole("link", { name: "Go to page 2" }),
			).toHaveAttribute("aria-current", "page"),
		);
		await userEvent.click(canvas.getByRole("link", { name: "Go to page 12" }));
		await expect(args.onPageChange).toHaveBeenCalledWith(12);
		await waitFor(() =>
			expect(canvas.getByLabelText("Go to next page")).toHaveAttribute(
				"aria-disabled",
				"true",
			),
		);
		await expect(canvas.getByLabelText("Go to next page")).toHaveAttribute(
			"tabindex",
			"-1",
		);
	},
});
export const Middle = meta.story({ args: { page: 6 } });
export const LastPage = meta.story({ args: { page: 12 } });
export const FewPages = meta.story({ args: { totalPages: 3 } });
export const SinglePage = meta.story({ args: { totalPages: 1 } });
