import { PrivacyPage } from "#/components/privacy/privacy-page";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Pages/Privacy",
	component: PrivacyPage,
	parameters: { layout: "fullscreen" },
	tags: ["!autodocs"],
});

export const Default = meta.story();
export const Phone = meta.story({
	globals: { viewport: { value: "phone", isRotated: false } },
});
