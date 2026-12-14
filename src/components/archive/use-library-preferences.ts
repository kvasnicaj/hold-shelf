import { useEffect, useState } from "react";
import { authClient } from "#/lib/auth-client";
import { validateLibrarySearch } from "./library-options";
import type { LibrarySearch } from "./types";

type Preferences = {
	comfortable?: boolean;
	recent?: string[];
	saved?: { name: string; search: LibrarySearch }[];
};
export function useLibraryPreferences() {
	const id = authClient.useSession().data?.user.id;
	const key = id ? `hold-shelf.library.${id}` : null;
	const [state, setState] = useState<{
		key: string | null;
		value: Preferences;
	}>({ key: null, value: {} });
	useEffect(() => {
		if (!key) return;
		try {
			const data = JSON.parse(localStorage.getItem(key) ?? "{}");
			setState({
				key,
				value: {
					comfortable: data.comfortable === true,
					recent: data.recent?.filter((s: unknown) => typeof s === "string"),
					saved: data.saved?.map(
						(item: { name: string; search: LibrarySearch }) => ({
							name: String(item.name),
							search: validateLibrarySearch(item.search),
						}),
					),
				},
			});
		} catch {
			setState({ key, value: {} });
		}
	}, [key]);
	const value = state.key === key ? state.value : {};
	function update(patch: Preferences) {
		let next = { ...value, ...patch };
		if (key)
			try {
				next = { ...JSON.parse(localStorage.getItem(key) ?? "{}"), ...patch };
				localStorage.setItem(key, JSON.stringify(next));
			} catch {
				/* Keep preferences in memory when storage is disabled. */
			}
		setState({ key, value: next });
	}
	return { ...value, update };
}
