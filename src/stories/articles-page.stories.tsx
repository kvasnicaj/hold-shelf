import { ArticlesPage } from "#/components/articles/articles-page";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Pages/Unread",
	component: ArticlesPage,
	parameters: { layout: "fullscreen", routePath: "/app/articles" },
	tags: ["!autodocs"],
	decorators: [
		(Story) => (
			<div className="mx-auto w-full max-w-6xl p-4 sm:p-8">
				<Story />
			</div>
		),
	],
});

export const Default = meta.story();
export const Empty = meta.story({ parameters: { mockScenario: "empty" } });
export const SearchNoResults = meta.story({
	parameters: { routePath: "/app/articles?q=unmatched-example" },
});
export const Phone = meta.story({
	globals: { viewport: { value: "phone", isRotated: false } },
});
