import {
	BookmarkSimple,
	BookOpen,
	Books,
	Check,
	CircleHalf,
	House,
	MagnifyingGlass,
	Plus,
} from "@phosphor-icons/react";
import { useQuery } from "@tanstack/react-query";
import { Link, useRouterState } from "@tanstack/react-router";
import { overviewOptions } from "#/components/archive/library-options";
import type { LibraryView } from "#/components/archive/types";
import { BrandLogo } from "#/components/brand/brand-logo";
import { SEARCH_FIELD_CLASS_NAME } from "#/components/layout/helpers";
import { NavLink } from "#/components/layout/nav-link";
import { SaveLinkAction } from "#/components/layout/save-link-action";
import { SidebarTagsSection } from "#/components/layout/sidebar-tags-section";
import { SidebarUserMenu } from "#/components/layout/sidebar-user-menu";

import { useSearch } from "#/components/search/use-search";
import { Button } from "#/components/ui/button";
import { cn } from "#/lib/utils";
import { getTags } from "#/server/tags";

export function AppSidebar() {
	const routerState = useRouterState();
	const currentPath = routerState.location.pathname;
	const searchParams = routerState.location.search as Record<string, string>;
	const { data: counts } = useQuery(overviewOptions());
	const active =
		currentPath === "/app/archive"
			? (searchParams.filter ?? "all")
			: currentPath === "/app/articles"
				? "unread"
				: currentPath === "/app/favorites"
					? "favorites"
					: null;
	const links: {
		view: LibraryView;
		icon: typeof Books;
		label: string;
		key?: string;
	}[] = [
		{ view: "all", icon: Books, label: "All articles", key: "l" },
		{ view: "unread", icon: BookOpen, label: "Unread", key: "u" },
		{ view: "reading", icon: CircleHalf, label: "In progress" },
		{ view: "favorites", icon: BookmarkSimple, label: "Favorites", key: "f" },
		{ view: "read", icon: Check, label: "Read" },
	];
	const search = useSearch();

	const { data: tagList = [] } = useQuery({
		queryKey: ["tags"],
		queryFn: () => getTags(),
	});

	return (
		<aside className="flex w-56 flex-col bg-sidebar pb-3 pl-3 pt-4 lg:pt-5">
			<Link
				to="/app/home"
				className="mb-5 flex h-9 shrink-0 items-center gap-2 px-2 no-underline"
			>
				<BrandLogo className="h-7" />
			</Link>

			<div className="mr-3 mb-4 space-y-2">
				<SaveLinkAction>
					<Button className="w-full justify-start" aria-keyshortcuts="S">
						<Plus />
						Save a link
						<kbd className="ml-auto border-primary-foreground/40 bg-transparent text-primary-foreground">
							S
						</kbd>
					</Button>
				</SaveLinkAction>
				<button
					type="button"
					onClick={search.open}
					aria-keyshortcuts="/"
					className={cn(
						SEARCH_FIELD_CLASS_NAME,
						"flex w-full items-center gap-2 rounded-md border px-3 text-sm text-muted-foreground outline-none transition-[color,box-shadow] hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
					)}
				>
					<MagnifyingGlass className="size-4 shrink-0" />
					Search
					<kbd className="ml-auto">/</kbd>
				</button>
			</div>

			<div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
				<nav aria-label="Main" className="mr-3 space-y-0.5">
					<NavLink
						href="/app/home"
						label="Home"
						icon={House}
						shortcutKey="h"
						isActive={currentPath === "/app/home"}
					/>
					<p className="px-2 pt-4 pb-1 text-xs font-semibold text-muted-foreground">
						Library
					</p>
					{links.map(({ view, icon, label, key }) => (
						<NavLink
							key={view}
							href="/app/archive"
							filter={view}
							icon={icon}
							label={label}
							isActive={active === view}
							shortcutKey={key}
							badge={counts?.[view]}
						/>
					))}
				</nav>

				<SidebarTagsSection
					tags={tagList}
					currentPath={currentPath}
					activeTagId={searchParams.tag}
				/>
			</div>

			<SidebarUserMenu />
		</aside>
	);
}
