import { AboutPage } from "#/components/about/about-page";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Pages/About",
	component: AboutPage,
	parameters: { layout: "fullscreen" },
	tags: ["!autodocs"],
});

export const Default = meta.story();
export const Phone = meta.story({
	globals: { viewport: { value: "phone", isRotated: false } },
});
