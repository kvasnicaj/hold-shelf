import { MobileNavigation } from "#/components/layout/mobile-navigation";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Layout/Mobile navigation",
	component: MobileNavigation,
	parameters: { layout: "fullscreen", routePath: "/app/articles" },
	tags: ["!autodocs"],
});

export const Phone = meta.story({
	globals: { viewport: { value: "phone", isRotated: false } },
});
