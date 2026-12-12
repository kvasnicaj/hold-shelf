import { SaveLinkAction } from "#/components/layout/save-link-action";
import { Button } from "#/components/ui/button";
export function EmptyLibraryCta() {
	return (
		<section className="rounded-xl border border-dashed px-6 py-12 text-center">
			<p className="font-serif text-xl font-semibold">Your library is empty.</p>
			<p className="mt-2 text-sm text-muted-foreground">
				Paste a link anywhere on this page to save your first article.
			</p>
			<SaveLinkAction>
				<Button className="mt-5">Save a link</Button>
			</SaveLinkAction>
		</section>
	);
}
