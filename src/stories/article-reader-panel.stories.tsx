import { ArticleReaderPanel } from "#/components/article-reader/article-reader-panel";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Reader/Panel",
	component: ArticleReaderPanel,
	parameters: {
		layout: "fullscreen",
		routePath: "/app/home#article=article-1",
	},
	tags: ["!autodocs"],
});

export const Ready = meta.story();
export const Unavailable = meta.story({
	parameters: { mockScenario: "unavailable" },
});
export const Loading = meta.story({ parameters: { mockScenario: "loading" } });
export const Failure = meta.story({ parameters: { mockScenario: "error" } });
export const Phone = meta.story({
	globals: { viewport: { value: "phone", isRotated: false } },
});
