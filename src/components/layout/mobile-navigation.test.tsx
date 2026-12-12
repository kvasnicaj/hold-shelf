import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { MobileNavigation } from "#/components/layout/mobile-navigation";
import { QuickSaveContext } from "#/components/quick-save/quick-save-context";
import { renderWithProviders } from "#/test/render";

const { routerState } = vi.hoisted(() => ({
	routerState: {
		location: {
			pathname: "/app/favorites",
		},
	},
}));

vi.mock("@tanstack/react-router", async () => {
	const actual = await vi.importActual<typeof import("@tanstack/react-router")>(
		"@tanstack/react-router",
	);

	return {
		...actual,
		Link: ({
			children,
			to,
			className,
			...props
		}: React.ComponentProps<"a"> & {
			to: string;
			className?: string;
		}) => (
			<a href={to} className={className} {...props}>
				{children}
			</a>
		),
		useRouterState: () => routerState,
	};
});

const openSearch = vi.fn();
vi.mock("#/components/search/use-search", () => ({
	useSearch: () => ({ open: openSearch }),
}));
describe("MobileNavigation", () => {
	it("renders four destinations around a one-tap save action", async () => {
		const user = userEvent.setup();
		const openQuickSave = vi.fn();
		renderWithProviders(
			<QuickSaveContext value={{ open: openQuickSave }}>
				<MobileNavigation />
			</QuickSaveContext>,
		);

		expect(screen.getByRole("navigation", { name: /primary/i })).toBeVisible();
		expect(screen.getByRole("link", { name: /home/i })).toHaveAttribute(
			"href",
			"/app/home",
		);
		const libraryLink = screen.getByRole("link", { name: /library/i });
		expect(libraryLink).toHaveAttribute("href", "/app/archive");
		expect(libraryLink).toHaveAttribute("aria-current", "page");
		expect(screen.getByRole("link", { name: "Tags" })).toHaveAttribute(
			"href",
			"/app/tags",
		);
		expect(screen.getAllByRole("link")).toHaveLength(3);
		await user.click(screen.getByRole("button", { name: "Search" }));
		expect(openSearch).toHaveBeenCalledOnce();

		await user.click(screen.getByRole("button", { name: "Save a link" }));
		expect(openQuickSave).toHaveBeenCalledTimes(1);
	});
});
