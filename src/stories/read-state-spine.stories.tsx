import { ReadStateSpine } from "#/components/articles/read-state-spine";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Articles/Read state spine",
	component: ReadStateSpine,
	args: { isRead: false },
});

export const Unread = meta.story();
export const Read = meta.story({ args: { isRead: true } });
