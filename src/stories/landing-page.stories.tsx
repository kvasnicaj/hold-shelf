import { LandingPage } from "#/components/home/landing-page";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Pages/Landing",
	component: LandingPage,
	parameters: { layout: "fullscreen" },
	tags: ["!autodocs"],
});

export const Default = meta.story();
export const Phone = meta.story({
	globals: { viewport: { value: "phone", isRotated: false } },
});
