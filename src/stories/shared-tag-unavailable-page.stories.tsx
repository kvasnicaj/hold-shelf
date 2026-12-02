import { SharedTagUnavailablePage } from "#/components/shared-tag/shared-tag-unavailable-page";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Pages/Unavailable shared list",
	component: SharedTagUnavailablePage,
	parameters: { layout: "fullscreen" },
	tags: ["!autodocs"],
});

export const Default = meta.story();
export const Phone = meta.story({
	globals: { viewport: { value: "phone", isRotated: false } },
});
