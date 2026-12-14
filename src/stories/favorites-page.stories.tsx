import { FavoritesPage } from "#/components/favorites/favorites-page";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Pages/Favorites",
	component: FavoritesPage,
	parameters: { layout: "fullscreen", routePath: "/app/favorites" },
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
	parameters: { routePath: "/app/favorites?q=unmatched-example" },
});
export const Phone = meta.story({
	globals: { viewport: { value: "phone", isRotated: false } },
});
