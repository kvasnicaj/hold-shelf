import { useRouterState } from "@tanstack/react-router";
import { AppBrandMark } from "#/components/layout/app-brand-mark";
import { AppToolbar } from "#/components/layout/app-toolbar";
import { ColumnNavbar } from "#/components/layout/column-navbar";

/** Phone-only bar: brand and account. Desktop uses the sidebar. */
export function TopBar() {
	const { location } = useRouterState();
	if (location.pathname === "/app/archive") return null;

	return (
		<ColumnNavbar
			aria-label="Main content navigation"
			className="pr-2 pl-4 md:hidden"
			left={[<AppBrandMark key="brand" />]}
			right={[<AppToolbar key="account" />]}
		/>
	);
}
