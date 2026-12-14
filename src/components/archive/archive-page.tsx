import { ArchiveTable } from "#/components/archive/archive-table";
import { useArchivePage } from "#/components/archive/use-archive-page";
import { BulkActionsPanel } from "#/components/articles/bulk-actions-panel";
import { AppPagination } from "#/components/pagination/app-pagination";
import { Button } from "#/components/ui/button";
import { getArticleCountLabel } from "#/lib/formatters";
import { pageSize } from "./library-options";
import { LibraryToolbar } from "./library-toolbar";
import { LoadMore } from "./load-more";
import { useLibraryPreferences } from "./use-library-preferences";

export function ArchivePage() {
	const { comfortable = false, update } = useLibraryPreferences();
	const {
		search,
		apply,
		mobile,
		loading,
		failed,
		hasMore,
		loadMore,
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
		clearSelection,
	} = useArchivePage();

	return (
		<div className="w-full max-md:-mt-4 md:space-y-4">
			<LibraryToolbar
				search={search}
				tags={tagList}
				mobile={mobile}
				count={getArticleCountLabel(total)}
				apply={apply}
				comfortable={comfortable}
				toggle={() => update({ comfortable: !comfortable })}
			/>

			{selectedIds.length > 0 && (
				<BulkActionsPanel
					count={selectedIds.length}
					onMarkRead={() => handleBulkToggleRead(selectedIds, true)}
					onMarkUnread={() => handleBulkToggleRead(selectedIds, false)}
					onDelete={() => handleDelete(selectedIds)}
					onClear={clearSelection}
				/>
			)}

			{articles.length === 0 ? (
				<div className="flex flex-col items-center justify-center py-20 text-center">
					<p className="text-lg text-muted-foreground">
						{Object.values(search).some(Boolean)
							? "No articles match your filters."
							: "No articles yet."}
					</p>
				</div>
			) : (
				<>
					<div data-comfortable={comfortable} className="group/library">
						<ArchiveTable
							articles={articles}
							rowSelection={rowSelection}
							onRowSelectionChange={setRowSelection}
							groupedByMonth={search.sort !== "title"}
							availableTags={tagList}
							onAddTag={handleAddTag}
							onRemoveTag={handleRemoveTag}
							onCreateTag={handleCreateTag}
							onOpenArticle={handleOpenArticle}
							onToggleRead={handleToggleRead}
							onToggleFavorite={handleToggleFavorite}
							onDelete={handleDelete}
						/>
					</div>
					<div className="space-y-2 pb-4 text-center text-meta text-muted-foreground">
						{total > pageSize && (
							<p>
								{(page - 1) * pageSize + 1}–
								{(page - 1) * pageSize + articles.length} of {total}
							</p>
						)}
						{mobile ? (
							<>
								{page > 1 && (
									<Button variant="ghost" onClick={() => goToPage(page - 1)}>
										Previous page
									</Button>
								)}
								{(hasMore || failed || loading) && (
									<LoadMore
										loading={loading}
										failed={!!failed}
										load={failed ? () => void failed.refetch() : loadMore}
									/>
								)}
							</>
						) : (
							<AppPagination
								page={page}
								totalPages={totalPages}
								onPageChange={goToPage}
							/>
						)}
					</div>
				</>
			)}
		</div>
	);
}
