import { CaretRight, Check } from "@phosphor-icons/react";
import { ArticleExternalLink } from "#/components/articles/article-external-link";
import { ReadingProgressBar } from "#/components/articles/reading-progress-bar";
import { useArticleMutations } from "#/components/articles/use-article-mutations";
import { useOpenArticle } from "#/components/articles/use-open-article";
import { ArticleSource } from "#/components/home/article-source";
import type { InProgressArticle } from "#/components/home/types";
import { Button } from "#/components/ui/button";

type ContinueReadingSectionProps = {
	articles: InProgressArticle[];
};

export function ContinueReadingSection({
	articles,
}: ContinueReadingSectionProps) {
	const { handleFinishReading, isPending } = useArticleMutations();
	const { handleOpenArticle } = useOpenArticle();
	const [lead] = articles;
	if (!lead) return null;
	const remaining = lead.wordCount
		? Math.max(
				1,
				Math.round((lead.wordCount * (1 - lead.progress / 10000)) / 220),
			)
		: null;
	const leadPercent = Math.round(lead.progress / 100);

	return (
		<section
			aria-label="Continue reading"
			className="relative rounded-lg bg-card py-3 pr-11 pl-4 border md:bg-background md:px-5 md:py-4"
		>
			<p className="text-xs font-semibold text-muted-foreground">
				Continue reading
			</p>
			<div className="mt-1 grid gap-3 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
				<div className="min-w-0">
					<ArticleExternalLink
						articleId={lead.id}
						href={lead.url}
						isRead={lead.isRead}
						onOpenArticle={handleOpenArticle}
						className="block font-serif text-lg leading-tight font-semibold text-foreground no-underline after:absolute after:inset-0 after:rounded-lg hover:underline focus-visible:after:outline-2 focus-visible:after:outline-ring md:text-xl md:after:hidden"
					>
						<span className="line-clamp-2 wrap-anywhere">
							{lead.title ?? lead.url}
						</span>
						<CaretRight
							aria-hidden="true"
							className="absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted-foreground md:hidden"
						/>
					</ArticleExternalLink>
					<div className="mt-1 flex min-w-0 items-center gap-1.5 text-meta text-muted-foreground md:mt-2">
						<ArticleSource article={lead} />
						<span aria-hidden="true">·</span>
						<span className="shrink-0 tabular-nums">
							{leadPercent}% read
							{remaining ? ` · ${remaining} min left` : ""}
						</span>
					</div>
				</div>
				<div className="hidden gap-2 md:flex">
					<Button
						variant="ghost"
						disabled={isPending}
						onClick={() => void handleFinishReading(lead.id)}
						aria-label={`Mark as read: ${lead.title ?? lead.url}`}
					>
						<Check />
						Mark as read
					</Button>
					<Button onClick={() => void handleOpenArticle(lead.id, lead.isRead)}>
						Continue
					</Button>
				</div>
			</div>

			<ReadingProgressBar percent={leadPercent} className="mt-3" />
		</section>
	);
}
