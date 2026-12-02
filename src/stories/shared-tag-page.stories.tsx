import { SharedTagPage } from "#/components/shared-tag/shared-tag-page";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Pages/Shared list",
	component: SharedTagPage,
	parameters: {
		layout: "fullscreen",
		routePath: "/share/storybook-example-sharing-link",
	},
	tags: ["!autodocs"],
});

export const Default = meta.story();
export const Empty = meta.story({ parameters: { mockScenario: "empty" } });
export const Phone = meta.story({
	globals: { viewport: { value: "phone", isRotated: false } },
});
