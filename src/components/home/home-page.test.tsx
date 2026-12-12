import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HomePage } from "#/components/home/home-page";
import { QuickSaveContext } from "#/components/quick-save/quick-save-context";
import type { Tag } from "#/components/tags/types";
import type { getDashboardStats, getRecentArticles } from "#/server/dashboard";
import { getContinueReading } from "#/server/library";
import { renderWithProviders } from "#/test/render";

type HomeLoaderData = {
	continueReading: Awaited<ReturnType<typeof getContinueReading>>;
	stats: Pick<
		Awaited<ReturnType<typeof getDashboardStats>>,
		"unread" | "total" | "readThisWeek" | "savedThisWeek"
	>;
	recent: Awaited<ReturnType<typeof getRecentArticles>>;
	tags: Tag[];
};

const {
	routeState,
	handleAddTagMock,
	handleRemoveTagMock,
	handleCreateTagMock,
} = vi.hoisted(() => ({
	routeState: {
		loaderData: {
			continueReading: [],
			stats: {
				unread: 3,
				total: 5,
				readThisWeek: 2,
				savedThisWeek: 4,
			},
			recent: {
				newestUnread: [],
				recentlySaved: [],

				oldestUnread: [],
			},
			tags: [],
		} as HomeLoaderData,
	},
	handleAddTagMock: vi.fn(),
	handleRemoveTagMock: vi.fn(),
	handleCreateTagMock: vi.fn(),
}));

vi.mock("@tanstack/react-router", async () => {
	const actual = await vi.importActual<typeof import("@tanstack/react-router")>(
		"@tanstack/react-router",
	);

	return {
		...actual,
		getRouteApi: () => ({
			useLoaderData: () => routeState.loaderData,
		}),
		Link: ({
			children,
			to,
			...props
		}: React.ComponentProps<"a"> & { to: string }) => (
			<a href={to} {...props}>
				{children}
			</a>
		),
	};
});

vi.mock("#/components/articles/use-open-article", () => ({
	useOpenArticle: () => ({
		handleOpenArticle: vi.fn().mockResolvedValue(undefined),
	}),
}));

vi.mock("#/components/articles/use-article-mutations", () => ({
	useArticleMutations: () => ({
		handleAddTag: handleAddTagMock,
		handleRemoveTag: handleRemoveTagMock,
		handleCreateTag: handleCreateTagMock,
	}),
}));

describe("HomePage", () => {
	beforeEach(() => {
		vi.useFakeTimers();
		vi.setSystemTime(new Date("2026-07-03T12:00:00.000Z"));
		routeState.loaderData = {
			continueReading: [],
			stats: {
				unread: 3,
				total: 5,
				readThisWeek: 2,
				savedThisWeek: 4,
			},
			recent: {
				newestUnread: [],
				recentlySaved: [
					{
						id: "saved-1",
						url: "https://example.com/saved",
						title: "Saved article",
						hostname: "example.com",
						faviconUrl: null,
						isRead: false,
						isFavorite: false,
						wordCount: 660,
						tags: [{ id: "t1", name: "Design", color: null }],
					},
				],
				oldestUnread: [
					{
						id: "unread-1",
						url: "https://example.com/unread",
						title: "Unread article",
						hostname: "example.com",
						faviconUrl: null,
						isRead: false,
						isFavorite: false,
						tags: [],
					},
				],
			},
			tags: [
				{ id: "t1", name: "Design", color: null },
				{ id: "t2", name: "Research", color: null },
			],
		};
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	it("keeps a small library in one list with unread first and row actions", () => {
		const { recent, stats } = routeState.loaderData;
		const [saved] = recent.recentlySaved;
		recent.recentlySaved.unshift({
			...saved,
			id: "read",
			title: "Read article",
			wordCount: null,
			isRead: true,
		});
		stats.total = 2;
		stats.unread = 1;
		renderWithProviders(<HomePage />);
		expect(screen.getByRole("heading", { name: "Home" })).toBeVisible();
		expect(screen.getByText("1 unread article")).toBeVisible();
		expect(
			screen.getByRole("heading", { name: "Your articles" }),
		).toBeVisible();
		expect(screen.getAllByRole("link").map((link) => link.textContent)).toEqual(
			["Saved article", "Read article"],
		);
		expect(screen.getByText("3 min read")).toBeVisible();
		expect(
			screen.getByRole("button", { name: "More actions for Saved article" }),
		).toBeVisible();
		expect(screen.queryByText("Recently saved")).not.toBeInTheDocument();
	});

	it("renders continue reading immediately without a second request after mounting", () => {
		routeState.loaderData.continueReading = [
			{
				id: "in-progress",
				title: "Pick up where you left off",
				url: "https://example.com/in-progress",
				hostname: "example.com",
				faviconUrl: null,
				isRead: false,
				progress: 3500,
				wordCount: null,
			},
		];
		vi.mocked(getContinueReading).mockClear();

		renderWithProviders(<HomePage />);

		expect(
			screen.getByRole("region", { name: "Continue reading" }),
		).toBeInTheDocument();
		expect(screen.getByText("Pick up where you left off")).toBeInTheDocument();
		expect(screen.getByText("35% read")).toBeInTheDocument();
		expect(getContinueReading).not.toHaveBeenCalled();
	});

	it("shows the empty library guidance when there are no articles", () => {
		routeState.loaderData = {
			continueReading: [],
			stats: {
				unread: 0,
				total: 0,
				readThisWeek: 0,
				savedThisWeek: 0,
			},
			recent: {
				newestUnread: [],
				recentlySaved: [],

				oldestUnread: [],
			},
			tags: [],
		};

		const open = vi.fn();
		renderWithProviders(
			<QuickSaveContext value={{ open }}>
				<HomePage />
			</QuickSaveContext>,
		);
		fireEvent.click(screen.getByRole("button", { name: "Save a link" }));
		expect(open).toHaveBeenCalledOnce();
		expect(screen.getByText("Your library is empty.")).toBeInTheDocument();
		expect(screen.getByText(/paste a link anywhere/i)).toBeInTheDocument();
	});

	it("hides Up next when there are no unread articles", () => {
		routeState.loaderData = {
			continueReading: [],
			stats: {
				unread: 0,
				total: 1,
				readThisWeek: 1,
				savedThisWeek: 1,
			},
			recent: {
				newestUnread: [],
				recentlySaved: [
					{
						id: "saved-1",
						url: "https://example.com/saved",
						title: "Saved article",
						hostname: "example.com",
						faviconUrl: null,
						isRead: true,
						isFavorite: false,
						tags: [],
					},
				],

				oldestUnread: [],
			},
			tags: [],
		};

		renderWithProviders(<HomePage />);

		expect(screen.queryByText("Up next")).not.toBeInTheDocument();
	});
});
