import { useQueryClient } from "@tanstack/react-query";
import { Link, useRouter } from "@tanstack/react-router";
import { useMemo } from "react";

import { SidebarTagItem } from "#/components/layout/sidebar-tag-item";
import { CreateTagDialog } from "#/components/tags/create-tag-dialog";
import type { Tag } from "#/components/tags/types";
import { createTag, deleteTag, updateTag } from "#/server/tags";

type SidebarTagsSectionProps = {
	tags: Array<Tag & { articleCount: number }>;
	currentPath: string;
	activeTagId?: string;
};

export function SidebarTagsSection({
	tags,
	currentPath,
	activeTagId,
}: SidebarTagsSectionProps) {
	const queryClient = useQueryClient();
	const router = useRouter();
	const sortedTags = useMemo(
		() =>
			[...tags].sort((left, right) => {
				if (right.articleCount !== left.articleCount) {
					return right.articleCount - left.articleCount;
				}

				return left.name.localeCompare(right.name);
			}),
		[tags],
	);
	const popularTags = sortedTags.slice(0, 6);
	function invalidateTags() {
		void queryClient.invalidateQueries({ queryKey: ["articles"] });
		void queryClient.invalidateQueries({ queryKey: ["tags"] });
		void router.invalidate();
	}

	async function handleCreateTag(name: string) {
		await createTag({ data: { name } });
		invalidateTags();
	}

	async function handleRenameTag(id: string, name: string) {
		await updateTag({ data: { id, name } });
		invalidateTags();
	}

	async function handleDeleteTag(id: string) {
		await deleteTag({ data: { id } });
		if (currentPath === "/app/tags" && activeTagId === id) {
			void router.navigate({ to: "/app/tags", search: {}, replace: true });
		}
		invalidateTags();
	}

	return (
		<section className="mt-6 flex min-h-28 flex-1 flex-col">
			<div className="mr-3 mb-2 flex items-center justify-between gap-2 px-2">
				<p className="text-xs font-semibold text-muted-foreground">Tags</p>
				<CreateTagDialog
					onCreate={handleCreateTag}
					triggerVariant="ghost"
					triggerSize="icon-xs"
					triggerClassName="text-muted-foreground hover:bg-accent hover:text-foreground [&_span]:sr-only"
					triggerAriaLabel="Create tag"
					collapseLabelOnMobile
				/>
			</div>
			<nav
				aria-label="Tags"
				className="min-h-0 flex-1 space-y-0.5 overflow-y-auto pr-3 [scrollbar-gutter:stable]"
			>
				{popularTags.length > 0 ? (
					popularTags.map((tag) => (
						<SidebarTagItem
							key={tag.id}
							tag={tag}
							isActive={currentPath === "/app/tags" && activeTagId === tag.id}
							onRename={(name) => handleRenameTag(tag.id, name)}
							onDelete={() => handleDeleteTag(tag.id)}
						/>
					))
				) : (
					<p className="px-2 py-3 text-sm text-muted-foreground">
						No tags yet.
					</p>
				)}
				<Link
					to="/app/tags"
					search={{}}
					className="block p-2 text-sm text-primary"
				>
					View all tags →
				</Link>
			</nav>
		</section>
	);
}
