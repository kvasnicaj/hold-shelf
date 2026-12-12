import { useQuery } from "@tanstack/react-query";
import { getRouteApi } from "@tanstack/react-router";
import { ContinueReadingSection } from "#/components/home/continue-reading-section";
import { EmptyLibraryCta } from "#/components/home/empty-library-cta";
import { getHomeSummary } from "#/components/home/helpers";
import { continueReadingOptions } from "#/components/home/query-options";
import { RecentArticlesSection } from "#/components/home/recent-articles-section";
import { PageHeading } from "#/components/layout/page-heading";

const route = getRouteApi("/app/home");

export function HomePage() {
	const { stats, recent, tags, continueReading } = route.useLoaderData();
	const { data: inProgress } = useQuery({
		...continueReadingOptions(),
		initialData: continueReading,
	});
	return (
		<div className="mx-auto flex w-full max-w-[50rem] flex-col gap-5 md:gap-7">
			<PageHeading title="Home" count={getHomeSummary(stats)} />
			{stats.total === 0 ? (
				<EmptyLibraryCta />
			) : (
				<>
					<ContinueReadingSection articles={inProgress} />
					<RecentArticlesSection
						{...recent}
						leadId={inProgress[0]?.id}
						availableTags={tags}
					/>
				</>
			)}
		</div>
	);
}
