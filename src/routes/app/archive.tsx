import { createFileRoute } from "@tanstack/react-router";
import { ArchivePage } from "#/components/archive/archive-page";
import {
	libraryInput,
	validateLibrarySearch,
} from "#/components/archive/library-options";
import {
	articleListOptions,
	tagListOptions,
} from "#/components/articles/query-options";
export const Route = createFileRoute("/app/archive")({
	validateSearch: validateLibrarySearch,
	loaderDeps: ({ search }) => search,
	loader: async ({ deps, context: { queryClient } }) => {
		const [articles, tags] = await Promise.all([
			queryClient.ensureQueryData(articleListOptions(libraryInput(deps))),
			queryClient.ensureQueryData(tagListOptions()),
		]);
		return { articles, tags };
	},
	component: ArchivePage,
});
