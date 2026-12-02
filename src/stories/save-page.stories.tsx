import { expect, userEvent } from "storybook/test";
import { SavePage } from "#/components/save/save-page";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Pages/Save link",
	component: SavePage,
	args: { url: "https://example.com/new-article" },
	parameters: { layout: "fullscreen" },
	tags: ["!autodocs"],
});

export const Confirm = meta.story({
	play: async ({ canvas }) => {
		await userEvent.click(canvas.getByRole("button", { name: "Save article" }));
		await expect(
			await canvas.findByRole("heading", { name: "All set" }),
		).toBeVisible();
		await expect(
			canvas.getByRole("link", { name: "Open Unread" }),
		).toBeVisible();
	},
});
export const MissingUrl = meta.story({ args: { url: undefined } });
export const DuplicateOnSave = meta.story({
	parameters: { mockScenario: "duplicate" },
	play: async ({ canvas }) => {
		await userEvent.click(canvas.getByRole("button", { name: "Save article" }));
		await expect(
			await canvas.findByRole("heading", { name: "All set" }),
		).toBeVisible();
		await expect(canvas.getByText(/already in your library/i)).toBeVisible();
	},
});
export const FailureOnSave = meta.story({
	parameters: { mockScenario: "error" },
	play: async ({ canvas }) => {
		await userEvent.click(canvas.getByRole("button", { name: "Save article" }));
		await expect(
			await canvas.findByRole("heading", { name: "We hit a snag" }),
		).toBeVisible();
		await expect(
			canvas.getByRole("button", { name: "Try saving again" }),
		).toBeEnabled();
	},
});
