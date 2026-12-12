import { List, Rows, X } from "@phosphor-icons/react";
import { ArticleSortSelect } from "#/components/articles/article-sort-select";
import { PageHeading } from "#/components/layout/page-heading";
import type { Tag } from "#/components/tags/types";
import { Button } from "#/components/ui/button";
import { LibraryFilters } from "./library-filters";
import { durations, libraryInput } from "./library-options";
import { LibraryViews } from "./library-views";
import type { LibrarySearch } from "./types";

type Props = {
	search: LibrarySearch;
	tags: Tag[];
	mobile: boolean;
	apply: (value: LibrarySearch) => void;
	count: string;
	comfortable: boolean;
	toggle: () => void;
};
export function LibraryToolbar({
	search,
	tags,
	mobile,
	apply,
	count,
	comfortable,
	toggle,
}: Props) {
	const ids = libraryInput(search).tagIds;
	const chips = ids.map((id) => ({
		key: `tag:${id}`,
		label: tags.find((t) => t.id === id)?.name ?? "Unknown tag",
		remove: () =>
			apply({ ...search, tag: undefined, tags: ids.filter((x) => x !== id) }),
	}));
	const labels = {
		q: search.q,
		source: search.source,
		duration: search.duration && durations[search.duration],
		saved: search.saved === "older" ? "Over 30 days ago" : search.saved,
		untagged: search.untagged ? "Untagged" : undefined,
		favorite: search.favorite ? "Favorites" : undefined,
	};
	for (const [key, label] of Object.entries(labels))
		if (label)
			chips.push({
				key,
				label,
				remove: () => apply({ ...search, [key]: undefined }),
			});
	return (
		<>
			<div className="sticky top-0 z-20 -mx-4 space-y-1 border-b bg-background px-4 py-1 sm:-mx-6 sm:px-6 md:static md:mx-0 md:space-y-4 md:border-0 md:bg-card md:p-0">
				<PageHeading
					title="Library"
					count={count}
					actions={
						<Button
							variant="ghost"
							size="icon-touch"
							aria-label={
								comfortable ? "Use compact rows" : "Use comfortable rows"
							}
							title={comfortable ? "Compact" : "Comfortable"}
							onClick={toggle}
						>
							{comfortable ? <List /> : <Rows />}
						</Button>
					}
				/>
				<div className="flex flex-wrap items-center justify-between gap-1">
					<div className="w-full lg:w-auto">
						<LibraryViews
							value={search.filter}
							onChange={(filter) =>
								apply({ ...search, filter, favorite: undefined })
							}
						/>
					</div>
					<div className="flex w-full items-center justify-between gap-2 lg:w-auto">
						<ArticleSortSelect
							ariaLabel="Sort library articles"
							value={search.sort}
							onChange={(sort) => apply({ ...search, sort })}
						/>
						<LibraryFilters
							search={search}
							tags={tags}
							mobile={mobile}
							apply={apply}
							count={chips.length}
						/>
					</div>
				</div>
			</div>
			{chips.length > 0 && (
				<div className="flex flex-wrap gap-1 py-2">
					{chips.map((chip) => (
						<Button
							variant="secondary"
							size="sm"
							key={chip.key}
							className="max-w-full"
							onClick={chip.remove}
							aria-label={`Remove ${chip.label}`}
						>
							<span className="truncate">{chip.label}</span>
							<X />
						</Button>
					))}
					<Button
						variant="ghost"
						size="sm"
						onClick={() => apply({ filter: search.filter, sort: search.sort })}
					>
						Clear all
					</Button>
				</div>
			)}
		</>
	);
}
