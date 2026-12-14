import { BookmarkSimple } from "@phosphor-icons/react";
import { views } from "./library-options";
import type { LibraryView } from "./types";

type Props = { value?: LibraryView; onChange: (view: LibraryView) => void };
export function LibraryViews({ value = "all", onChange }: Props) {
	return (
		<fieldset
			aria-label="Library view"
			className="flex min-w-0 items-center justify-between gap-0.5 rounded-lg bg-muted p-0.5 text-sm max-[360px]:text-xs"
		>
			{(Object.keys(views) as LibraryView[]).map((view) => (
				<button
					type="button"
					key={view}
					aria-label={views[view]}
					aria-pressed={value === view}
					onClick={() => onChange(view)}
					className="flex h-10 flex-1 items-center justify-center rounded-md px-1.5 font-medium whitespace-nowrap text-muted-foreground hover:text-foreground aria-pressed:bg-card aria-pressed:font-bold aria-pressed:text-foreground aria-pressed:ring-1 aria-pressed:ring-border md:h-8 md:px-2"
				>
					{view === "favorites" ? (
						<>
							<BookmarkSimple
								weight={value === view ? "fill" : "regular"}
								className="size-4 sm:hidden"
							/>
							<span className="hidden sm:inline">{views[view]}</span>
						</>
					) : (
						views[view]
					)}
				</button>
			))}
		</fieldset>
	);
}
