import { useQueries, useQuery } from "@tanstack/react-query";
import { getRouteApi, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import {
	articleListOptions,
	tagListOptions,
} from "#/components/articles/query-options";
import { useArticleMutations } from "#/components/articles/use-article-mutations";
import { useOpenArticle } from "#/components/articles/use-open-article";
import { useIsMobile } from "#/hooks/use-mobile";
import { useScopedState } from "#/hooks/use-scoped-state";
import { libraryInput, pageSize } from "./library-options";
import type { LibrarySearch } from "./types";

const NO_SELECTION: Record<string, boolean> = {};

const route = getRouteApi("/app/archive");

export function useArchivePage() {
	const initialData = route.useLoaderData();
	const search = route.useSearch();
	const { page: searchPage } = search;
	const input = libraryInput(search);
	const mobile = useIsMobile();
	const page = searchPage ?? 1;
	const key = JSON.stringify(input);
	const [extra, setExtra] = useScopedState(key, 0);
	const navigate = useNavigate({ from: "/app/archive" });
	// Selection belongs to the rows currently shown; filters and pages reset it.
	const [rowSelection, setRowSelection] = useScopedState(
		key + String(mobile),
		NO_SELECTION,
	);
	const { handleOpenArticle } = useOpenArticle();
	const {
		handleToggleRead,
		handleToggleFavorite,
		handleDelete,
		handleBulkToggleRead,
		handleAddTag,
		handleRemoveTag,
		handleCreateTag,
	} = useArticleMutations({
		onSelectionClear: () => setRowSelection({}),
	});

	const { data: result } = useQuery({
		...articleListOptions(input),
		initialData: initialData.articles,
	});
	const { data: tagList = [] } = useQuery({
		...tagListOptions(),
		initialData: initialData.tags,
	});

	const total = result?.total ?? 0;
	const totalPages = Math.ceil(total / pageSize);
	const loaded = mobile ? Math.min(extra, Math.max(0, totalPages - page)) : 0;
	const more = useQueries({
		queries: Array.from({ length: loaded }, (_, i) =>
			articleListOptions({ ...input, offset: (page + i) * pageSize }),
		),
	});
	const articles = [
		...new Map(
			[
				...(result?.items ?? []),
				...more.flatMap((r) => r.data?.items ?? []),
			].map((item) => [item.id, item]),
		).values(),
	];
	const failed = more.find((r) => r.isError);
	const loading = more.some((r) => r.isFetching);

	useEffect(() => {
		if (result && page > Math.max(1, totalPages))
			void navigate({
				search: (prev) => ({
					...prev,
					page: totalPages > 1 ? totalPages : undefined,
				}),
				replace: true,
			});
	}, [result, page, totalPages, navigate]);

	const selectedIds = Object.keys(rowSelection).filter(
		(id) => rowSelection[id] && articles.some((article) => article.id === id),
	);

	function updateSearch(partial: LibrarySearch) {
		navigate({ search: (prev) => ({ ...prev, ...partial }), replace: true });
	}
	function goToPage(nextPage: number) {
		const clampedPage = Math.min(
			Math.max(nextPage, 1),
			Math.max(totalPages, 1),
		);

		updateSearch({ page: clampedPage > 1 ? clampedPage : undefined });
	}

	return {
		search,
		mobile,
		loading,
		failed,
		hasMore: page + loaded < totalPages,
		loadMore: () => setExtra((n) => n + 1),
		apply: (next: LibrarySearch) =>
			navigate({ search: () => ({ ...next, page: undefined }), replace: true }),

		page,
		articles,
		total,
		totalPages,
		tagList,
		rowSelection,
		selectedIds,
		setRowSelection,
		handleOpenArticle,
		handleToggleRead,
		handleToggleFavorite,
		handleDelete,
		handleBulkToggleRead,
		handleAddTag,
		handleRemoveTag,
		handleCreateTag,
		goToPage,
		clearSelection: () => setRowSelection({}),
	};
}
