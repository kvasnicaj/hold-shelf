import { queryOptions } from "@tanstack/react-query";
import { getLibraryOverview } from "#/server/dashboard";
import type { LibrarySearch, LibraryView } from "./types";
export const pageSize = 40;
export const views = {
	all: "All",
	unread: "Unread",
	reading: "In progress",
	favorites: "Favorites",
	read: "Read",
};
export const durations = {
	short: "Under 5 min",
	medium: "5–15 min",
	long: "Over 15 min",
};
export const overviewOptions = () =>
	queryOptions({
		queryKey: ["articles", "overview"],
		queryFn: () => getLibraryOverview(),
		staleTime: 60000,
	});
export function validateLibrarySearch(
	s: Record<string, unknown>,
): LibrarySearch {
	const tags = Array.isArray(s.tags)
		? s.tags
				.filter((id): id is string => typeof id === "string" && !!id)
				.slice(0, 20)
		: [];
	return {
		q: typeof s.q === "string" ? s.q.slice(0, 200) : undefined,
		filter:
			typeof s.filter === "string" && Object.hasOwn(views, s.filter)
				? (s.filter as LibraryView)
				: undefined,
		sort:
			s.sort === "title" || s.sort === "oldest" || s.sort === "newest"
				? s.sort
				: undefined,
		tag: typeof s.tag === "string" && s.tag ? s.tag : undefined,
		tags: tags.length ? tags : undefined,
		page:
			typeof s.page === "number" &&
			Number.isInteger(s.page) &&
			s.page > 1 &&
			s.page <= 251
				? s.page
				: undefined,
		source:
			typeof s.source === "string" && s.source.trim()
				? s.source.trim().slice(0, 255)
				: undefined,
		saved:
			typeof s.saved === "string" &&
			/^(older|[0-9]{4}(-(0[1-9]|1[0-2]))?)$/.test(s.saved)
				? s.saved
				: undefined,
		duration:
			typeof s.duration === "string" && Object.hasOwn(durations, s.duration)
				? (s.duration as LibrarySearch["duration"])
				: undefined,
		untagged: s.untagged === true || undefined,
		favorite: s.favorite === true || undefined,
	};
}
export function libraryInput(s: LibrarySearch) {
	return {
		isRead:
			s.filter === "read" ? true : s.filter === "unread" ? false : undefined,
		isFavorite: s.filter === "favorites" || s.favorite || undefined,
		inProgress: s.filter === "reading" || undefined,
		search: s.q,
		sort: s.sort,
		source: s.source,
		duration: s.duration,
		saved: s.saved,
		untagged: s.untagged,
		tagIds: s.untagged ? [] : s.tags?.length ? s.tags : s.tag ? [s.tag] : [],
		limit: pageSize,
		offset: ((s.page ?? 1) - 1) * pageSize,
	};
}
