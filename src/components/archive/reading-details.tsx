import { getReadingTimeLabel } from "#/components/article-reader/helpers";
import { ReadingProgressBar } from "#/components/articles/reading-progress-bar";
import type { ArticleWithTags } from "#/components/articles/types";
export function ReadingDetails({ article }: { article: ArticleWithTags }) {
	const { wordCount, progress } = article;
	const details = [
		getReadingTimeLabel(wordCount ?? undefined),
		progress && progress < 9800
			? `${Math.max(1, Math.round(progress / 100))}%`
			: null,
	]
		.filter(Boolean)
		.join(" · ");
	return details ? (
		<div className="shrink-0 text-meta text-muted-foreground tabular-nums before:content-['·_']">
			{details}
			{progress && progress < 9800 ? (
				<ReadingProgressBar
					percent={progress / 100}
					className="mt-1 hidden group-data-[comfortable=true]/library:block"
				/>
			) : null}
		</div>
	) : null;
}
