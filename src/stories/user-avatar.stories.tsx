import { UserAvatar } from "#/components/layout/user-avatar";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Layout/Avatar",
	component: UserAvatar,
	args: { name: "Alex Reader" },
});

export const Initial = meta.story();
export const MissingName = meta.story({ args: { name: null } });
export const Image = meta.story({ args: { image: "/logo192.png" } });
export const BrokenImage = meta.story({
	args: { image: "data:image/png;base64,invalid" },
});
export const Large = meta.story({ args: { className: "size-12 text-lg" } });
