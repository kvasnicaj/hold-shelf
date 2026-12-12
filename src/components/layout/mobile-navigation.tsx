import {
	Books,
	House,
	MagnifyingGlass,
	Plus,
	Tag as TagIcon,
} from "@phosphor-icons/react";
import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { validateLibrarySearch } from "#/components/archive/library-options";
import type { LibraryView } from "#/components/archive/types";
import { getMobileTabClassName } from "#/components/layout/helpers";
import { MobileNavTabContent } from "#/components/layout/mobile-nav-tab-content";
import { SaveLinkAction } from "#/components/layout/save-link-action";
import { useSearch } from "#/components/search/use-search";

export function MobileNavigation() {
	const { pathname: currentPath, search } = useRouterState().location;
	const { open } = useSearch();
	const view =
		currentPath === "/app/archive"
			? (search.filter ?? "all")
			: currentPath === "/app/articles"
				? "unread"
				: currentPath === "/app/favorites"
					? "favorites"
					: undefined;
	const [last, setLast] = useState<LibraryView>("all");
	useEffect(() => {
		try {
			if (view) {
				setLast(view);
				localStorage.setItem("hold-shelf.view", view);
			} else
				setLast(
					validateLibrarySearch({
						filter: localStorage.getItem("hold-shelf.view"),
					}).filter ?? "all",
				);
		} catch {
			/* Storage is optional. */
		}
	}, [view]);
	const primaryNavItems = [
		{ label: "Home", icon: House, href: "/app/home" },
		{ label: "Library", icon: Books, href: "/app/archive" },
		{ label: "Tags", icon: TagIcon, href: "/app/tags" },
	];

	const tabs = primaryNavItems.map((item) => {
		const isActive =
			item.href === "/app/archive" ? !!view : currentPath === item.href;

		return (
			<li key={item.href} className="min-w-0">
				<Link
					to={item.href}
					search={
						item.href === "/app/archive" && last !== "all"
							? { filter: last }
							: {}
					}
					aria-current={isActive ? "page" : undefined}
					className={getMobileTabClassName(isActive)}
				>
					<MobileNavTabContent
						icon={item.icon}
						label={item.label}
						isActive={isActive}
					/>
				</Link>
			</li>
		);
	});

	return (
		<nav
			aria-label="Primary"
			className="fixed inset-x-0 bottom-0 z-40 border-t border-input bg-muted px-1.5 pt-1 pb-[calc(env(safe-area-inset-bottom)+0.25rem)] md:hidden"
		>
			<ul className="grid grid-cols-5">
				{tabs.slice(0, 2)}
				<li className="min-w-0">
					<SaveLinkAction>
						<button
							type="button"
							aria-label="Save a link"
							className={getMobileTabClassName(true)}
						>
							<MobileNavTabContent icon={Plus} label="Save" primary />
						</button>
					</SaveLinkAction>
				</li>
				<li>
					<button
						type="button"
						className={getMobileTabClassName(false)}
						onClick={open}
					>
						<MobileNavTabContent icon={MagnifyingGlass} label="Search" />
					</button>
				</li>
				{tabs.slice(2)}
			</ul>
		</nav>
	);
}
