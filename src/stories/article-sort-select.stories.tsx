import { fn } from "storybook/test";
import { ArticleSortSelect } from "#/components/articles/article-sort-select";
import { useStoryState } from "#/stories/use-story-state";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Articles/Sort select",
	component: ArticleSortSelect,
	args: { value: "newest", onChange: fn(), className: "w-44" },
	render: function Render(initialArgs) {
		const [args, updateArgs] = useStoryState(initialArgs);
		return (
			<ArticleSortSelect
				{...args}
				onChange={(value) => {
					args.onChange(value);
					updateArgs({ value });
				}}
			/>
		);
	},
});

export const Newest = meta.story();
export const Oldest = meta.story({ args: { value: "oldest" } });
export const Title = meta.story({ args: { value: "title" } });
