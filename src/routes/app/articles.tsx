import { createFileRoute, redirect } from "@tanstack/react-router";
import { pageSize } from "#/components/archive/library-options";
import { validateArticleCollectionSearch } from "#/components/articles/helpers";
export const Route = createFileRoute("/app/articles")({
	validateSearch: (s) => validateArticleCollectionSearch(s, 10),
	loaderDeps: ({ search }) => search,
	loader: ({
		deps: search,
		location,
	}): import("#/components/articles/types").ArticleCollectionLoaderData => {
		throw redirect({
			to: "/app/archive",
			search: {
				...search,
				filter: "unread",
				page: Math.floor((((search.page ?? 1) - 1) * 10) / pageSize) + 1,
			},
			hash: location.hash,
			replace: true,
		});
	},
});
