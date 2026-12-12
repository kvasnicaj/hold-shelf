import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { AppLayout } from "#/components/layout/app-layout";

const meta = {
	title: "Layout/App shell",
	component: AppLayout,
	parameters: { layout: "fullscreen", routePath: "/app/home", appShell: true },
	tags: ["!autodocs"],
} satisfies Meta<typeof AppLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Home: Story = {};
export const ReadingQueue: Story = {
	parameters: { mockScenario: "full-shelf" },
};
export const LargeQueue: Story = {
	parameters: { mockScenario: "large-library" },
};
export const Library: Story = { parameters: { routePath: "/app/archive" } };
export const Reading: Story = {
	parameters: { routePath: "/app/home#article=article-1" },
};
export const Phone: Story = {
	parameters: {
		mockScenario: "full-shelf",
		viewport: {
			options: {
				phoneWithToolbar: {
					name: "Phone with browser controls",
					styles: { width: "402px", height: "658px" },
					type: "mobile",
				},
			},
		},
	},
	globals: { viewport: { value: "phoneWithToolbar", isRotated: false } },
	play: async ({ canvas, canvasElement }) => {
		const latest = within(
			await canvas.findByRole("region", { name: "Up next" }),
		);
		const nav = canvas.getByRole("navigation", { name: "Primary" });
		await canvasElement.ownerDocument.fonts.ready;
		const rows = latest.getAllByRole("listitem");
		await expect(rows[2].getBoundingClientRect().bottom).toBeLessThanOrEqual(
			nav.getBoundingClientRect().top,
		);
	},
};
export const SaveAndReadWithKeyboard: Story = {
	play: async ({ canvas, canvasElement, step }) => {
		const body = within(canvasElement.ownerDocument.body);
		await canvas.findByRole("heading", { name: "Home" });
		await step("Save a link using the keyboard shortcut", async () => {
			await userEvent.keyboard("s");
			const save = within(
				await body.findByRole("dialog", { name: "Save a link" }),
			);
			await userEvent.type(
				save.getByLabelText("Link"),
				"https://example.com/from-keyboard",
			);
			await userEvent.keyboard("{Shift>}{Enter}{/Shift}");
		});
		await step(
			"Read the saved article and return to the updated shelf",
			async () => {
				const reader = within(
					await body.findByRole("dialog", { name: "Article reader" }),
				);
				await expect(
					await reader.findByRole("heading", {
						name: "Your saved demo article",
					}),
				).toBeVisible();
				await userEvent.click(
					reader.getByRole("button", { name: "Close reader" }),
				);
				await waitFor(() =>
					expect(
						body.queryByRole("dialog", { name: "Article reader" }),
					).not.toBeInTheDocument(),
				);
				await expect(
					await canvas.findByText("3 unread articles"),
				).toBeVisible();
				const savedLinks = await canvas.findAllByRole("link", {
					name: "Your saved demo article",
				});
				await expect(savedLinks[0]).toBeVisible();
			},
		);
	},
};
export const PhoneSaveFlow: Story = {
	globals: { viewport: { value: "phone", isRotated: false } },
	play: async ({ canvas, canvasElement, step }) => {
		const body = within(canvasElement.ownerDocument.body);
		await canvas.findByRole("heading", { name: "Your articles" });
		await step("Save from the phone navigation", async () => {
			await userEvent.click(
				canvas.getByRole("button", { name: "Save a link" }),
			);
			const save = within(
				await body.findByRole("dialog", { name: "Save a link" }),
			);
			await userEvent.type(
				save.getByLabelText("Link"),
				"https://example.com/from-phone",
			);
			await userEvent.click(save.getByRole("button", { name: "Save" }));
			await waitFor(() =>
				expect(body.getByText("Saved to Unread")).toBeVisible(),
			);
			await expect(
				await canvas.findByRole("link", { name: "Your saved demo article" }),
			).toBeVisible();
		});
		await step("Open the saved article from the confirmation", async () => {
			await userEvent.click(body.getByRole("button", { name: "Read now" }));
			const reader = within(
				await body.findByRole("dialog", { name: "Article reader" }),
			);
			await expect(
				await reader.findByRole("heading", { name: "Your saved demo article" }),
			).toBeVisible();
		});
	},
};

export const LargeLibrary: Story = {
	parameters: { routePath: "/app/archive", mockScenario: "large-library" },
};
export const PhoneLibrary: Story = {
	parameters: { routePath: "/app/archive", mockScenario: "large-library" },
	globals: { viewport: { value: "phone", isRotated: false } },
	play: async ({ canvas, canvasElement }) => {
		const body = within(canvasElement.ownerDocument.body);
		await canvas.findByText("428 articles");
		await waitFor(() =>
			expect(canvas.getAllByRole("article")).toHaveLength(40),
		);
		const rows = canvas.getAllByRole("article");
		await expect(rows[0].getBoundingClientRect().top).toBeLessThan(200);
		await userEvent.click(canvas.getByRole("button", { name: "Filters" }));
		const sheet = within(await body.findByRole("dialog", { name: "Filters" }));
		await userEvent.selectOptions(
			sheet.getByLabelText("Reading time"),
			"short",
		);
		await userEvent.click(
			await sheet.findByRole("button", { name: /Show [0-9]+ articles/ }),
		);
		await canvas.findByRole("button", { name: "Remove Under 5 min" });
		await userEvent.click(canvas.getByRole("button", { name: "Clear all" }));
		await canvas.findByText("428 articles");
		await userEvent.click(canvas.getByRole("button", { name: "Load more" }));
		await waitFor(() =>
			expect(canvas.getAllByRole("article")).toHaveLength(80),
		);
	},
};

export const SavedLibraryView: Story = {
	parameters: {
		routePath: "/app/archive?filter=unread",
		mockScenario: "large-library",
	},
	play: async ({ canvas, canvasElement }) => {
		const body = within(canvasElement.ownerDocument.body);
		await userEvent.click(
			await canvas.findByRole("button", { name: "Filters" }),
		);
		const sheet = within(await body.findByRole("dialog", { name: "Filters" }));
		await userEvent.selectOptions(
			sheet.getByLabelText("Reading time"),
			"short",
		);
		await userEvent.type(sheet.getByLabelText("Filter name"), "Coffee break");
		await userEvent.click(sheet.getByRole("button", { name: "Save filter" }));
		await userEvent.click(sheet.getByRole("button", { name: "Reset" }));
		await userEvent.click(sheet.getByRole("button", { name: "Coffee break" }));
		await expect(sheet.getByLabelText("Reading time")).toHaveValue("short");
		await expect(sheet.getByLabelText("Reading status")).toHaveValue("unread");
		await userEvent.click(
			sheet.getByRole("button", { name: "Remove Coffee break" }),
		);
		await userEvent.click(
			await sheet.findByRole("button", { name: /Show [0-9]+ articles/ }),
		);
		await canvas.findByRole("button", { name: "Remove Under 5 min" });
		await userEvent.keyboard("/");
		const dialog = within(await body.findByRole("dialog", { name: "Search" }));
		await expect(
			dialog.getByRole("button", { name: "Unread" }),
		).toHaveAttribute("aria-pressed", "true");
		await userEvent.click(dialog.getByRole("button", { name: "All" }));
		await userEvent.type(dialog.getByRole("searchbox"), "typography{Enter}");
		await canvas.findByRole("button", { name: "Remove typography" });
		await expect(canvas.getByRole("button", { name: "All" })).toHaveAttribute(
			"aria-pressed",
			"true",
		);
	},
};
