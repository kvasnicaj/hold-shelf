import { createFileRoute, redirect } from "@tanstack/react-router";
import { pageSize } from "#/components/archive/library-options";
import { validateArticleCollectionSearch } from "#/components/articles/helpers";
export const Route = createFileRoute("/app/favorites")({
	validateSearch: (s) => validateArticleCollectionSearch(s, 20),
	loaderDeps: ({ search }) => search,
	loader: ({
		deps: search,
		location,
	}): import("#/components/articles/types").ArticleCollectionLoaderData => {
		throw redirect({
			to: "/app/archive",
			search: {
				...search,
				filter: "favorites",
				page: Math.floor((((search.page ?? 1) - 1) * 20) / pageSize) + 1,
			},
			hash: location.hash,
			replace: true,
		});
	},
});
