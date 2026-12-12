import { SlidersHorizontal, X } from "@phosphor-icons/react";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { articleListOptions } from "#/components/articles/query-options";
import type { Tag } from "#/components/tags/types";
import { Button } from "#/components/ui/button";
import { Input } from "#/components/ui/input";
import {
	Sheet,
	SheetContent,
	SheetFooter,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "#/components/ui/sheet";
import { useDebouncedValue } from "#/hooks/use-debounced-value";
import {
	durations,
	libraryInput,
	overviewOptions,
	views,
} from "./library-options";
import type { LibrarySearch } from "./types";
import { useLibraryPreferences } from "./use-library-preferences";

type Props = {
	search: LibrarySearch;
	tags: Tag[];
	mobile: boolean;
	apply: (value: LibrarySearch) => void;
	count: number;
};
export function LibraryFilters({ search, tags, mobile, apply, count }: Props) {
	const [open, setOpen] = useState(false);
	const [draft, setDraft] = useState(search);
	const [term, setTerm] = useState("");
	const [name, setName] = useState("");
	const { saved = [], update } = useLibraryPreferences();
	const { data: overview } = useQuery({ ...overviewOptions(), enabled: open });
	const delayed = useDebouncedValue(draft);
	const { data } = useQuery({
		...articleListOptions({ ...libraryInput(delayed), limit: 1, offset: 0 }),
		enabled: open,
	});
	const ids = libraryInput(draft).tagIds;
	const select =
		"block mt-1 h-10 w-full rounded-md border border-input bg-card px-2 font-normal";
	function patch(change: LibrarySearch) {
		setDraft({ ...draft, ...change, page: undefined });
	}
	return (
		<Sheet
			open={open}
			onOpenChange={(next) => {
				if (next) {
					setDraft(search);
					setTerm("");
					setName("");
				}
				setOpen(next);
			}}
		>
			<SheetTrigger asChild>
				<Button variant="outline">
					<SlidersHorizontal />
					Filters{count > 0 ? ` · ${count}` : ""}
				</Button>
			</SheetTrigger>
			<SheetContent
				side={mobile ? "bottom" : "right"}
				aria-describedby={undefined}
				className="gap-0 max-md:max-h-[90dvh] max-md:rounded-t-xl"
			>
				<SheetHeader>
					<SheetTitle>Filters</SheetTitle>
				</SheetHeader>
				<div className="min-h-0 space-y-4 overflow-y-auto border-y px-5 py-4 text-sm">
					{saved.length > 0 && (
						<div>
							<h3 className="font-semibold">Saved filters</h3>
							{saved.map((item) => (
								<div key={item.name} className="flex items-center">
									<Button
										variant="ghost"
										className="min-w-0 flex-1 justify-start"
										onClick={() => setDraft(item.search)}
									>
										<span className="truncate">{item.name}</span>
									</Button>
									<Button
										variant="ghost"
										size="icon"
										aria-label={`Remove ${item.name}`}
										onClick={() =>
											update({
												saved: saved.filter(
													(entry) => entry.name !== item.name,
												),
											})
										}
									>
										<X />
									</Button>
								</div>
							))}
						</div>
					)}
					{draft.q && (
						<Button
							variant="secondary"
							className="max-w-full"
							onClick={() => patch({ q: undefined })}
						>
							<span className="truncate">{draft.q}</span>
							<X />
						</Button>
					)}
					<label className="block font-semibold">
						Reading status
						<select
							className={select}
							value={
								draft.filter === "favorites" ? "all" : (draft.filter ?? "all")
							}
							onChange={(e) =>
								patch({
									filter: e.target.value as LibrarySearch["filter"],
									favorite: draft.filter === "favorites" || draft.favorite,
								})
							}
						>
							{Object.entries(views)
								.filter(([id]) => id !== "favorites")
								.map(([id, label]) => (
									<option key={id} value={id}>
										{label}
									</option>
								))}
						</select>
					</label>
					<label className="flex min-h-9 items-center gap-2">
						<input
							type="checkbox"
							className="size-4 accent-primary"
							checked={draft.filter === "favorites" || !!draft.favorite}
							onChange={(e) =>
								patch({
									filter:
										draft.filter === "favorites" ? undefined : draft.filter,
									favorite: e.target.checked || undefined,
								})
							}
						/>
						Favorites only
					</label>
					<label className="block font-semibold">
						Reading time
						<select
							className={select}
							value={draft.duration ?? ""}
							onChange={(e) =>
								patch({
									duration:
										(e.target.value as LibrarySearch["duration"]) || undefined,
								})
							}
						>
							<option value="">Any length</option>
							{Object.entries(durations).map(([id, label]) => (
								<option key={id} value={id}>
									{label}
								</option>
							))}
						</select>
					</label>
					<fieldset>
						<legend className="mb-2 font-semibold">Tags</legend>
						<Input
							type="search"
							placeholder="Find a tag"
							aria-label="Find a tag"
							value={term}
							onChange={(e) => setTerm(e.target.value)}
						/>
						<div className="max-h-44 overflow-y-auto">
							<label className="flex min-h-10 items-center gap-2">
								<input
									type="checkbox"
									className="size-4 accent-primary"
									checked={!!draft.untagged}
									onChange={(e) =>
										patch({
											untagged: e.target.checked || undefined,
											tag: undefined,
											tags: undefined,
										})
									}
								/>
								Untagged
							</label>
							{tags
								.filter((tag) =>
									tag.name.toLowerCase().includes(term.toLowerCase()),
								)
								.map((tag) => (
									<label
										key={tag.id}
										className="flex min-h-10 items-center gap-2"
									>
										<input
											type="checkbox"
											className="size-4 accent-primary"
											checked={ids.includes(tag.id)}
											disabled={ids.length >= 20 && !ids.includes(tag.id)}
											onChange={(e) =>
												patch({
													untagged: undefined,
													tag: undefined,
													tags: e.target.checked
														? [...ids, tag.id]
														: ids.filter((id) => id !== tag.id),
												})
											}
										/>
										<span className="truncate">{tag.name}</span>
										<span className="ml-auto text-muted-foreground">
											{tag.articleCount}
										</span>
									</label>
								))}
						</div>
						<p className="text-xs text-muted-foreground">
							Matches any selected tag · up to 20
						</p>
					</fieldset>
					<label className="block font-semibold">
						Source
						<select
							className={select}
							value={draft.source ?? ""}
							onChange={(e) => patch({ source: e.target.value || undefined })}
						>
							<option value="">All sites</option>
							{overview?.sources.map(({ name, count }) => (
								<option key={name} value={name}>
									{name} ({count})
								</option>
							))}
						</select>
					</label>
					<label className="block font-semibold">
						Date saved
						<select
							className={select}
							value={draft.saved ?? ""}
							onChange={(e) => patch({ saved: e.target.value || undefined })}
						>
							<option value="">Any date</option>
							<option value="older">Over 30 days ago</option>
							{draft.saved &&
								draft.saved !== "older" &&
								!overview?.months.some((month) =>
									month.startsWith(draft.saved ?? ""),
								) && <option value={draft.saved}>{draft.saved}</option>}
							{Array.from(
								new Set(overview?.months.map((month) => month.slice(0, 4))),
							).map((year) => (
								<optgroup key={year} label={year}>
									<option value={year}>All of {year}</option>
									{overview?.months
										.filter((month) => month.startsWith(year))
										.map((month) => (
											<option key={month} value={month}>
												{new Date(`${month}-01`).toLocaleString("en", {
													month: "long",
													year: "numeric",
													timeZone: "UTC",
												})}
											</option>
										))}
								</optgroup>
							))}
						</select>
					</label>
					<div className="flex gap-2">
						<Input
							aria-label="Filter name"
							placeholder="Name this filter"
							maxLength={40}
							value={name}
							onChange={(e) => setName(e.target.value)}
						/>
						<Button
							variant="outline"
							disabled={
								!name.trim() || saved.some((item) => item.name === name.trim())
							}
							onClick={() => {
								update({
									saved: [
										...saved,
										{
											name: name.trim(),
											search: { ...draft, page: undefined },
										},
									],
								});
								setName("");
							}}
						>
							Save filter
						</Button>
					</div>
				</div>
				<SheetFooter className="flex-row pb-[max(1rem,env(safe-area-inset-bottom))]">
					<Button variant="ghost" onClick={() => setDraft({})}>
						Reset
					</Button>
					<Button
						className="flex-1"
						onClick={() => {
							apply(draft);
							setOpen(false);
						}}
					>
						{data && draft === delayed
							? `Show ${data.total} ${data.total === 1 ? "article" : "articles"}`
							: "Apply filters"}
					</Button>
				</SheetFooter>
			</SheetContent>
		</Sheet>
	);
}
