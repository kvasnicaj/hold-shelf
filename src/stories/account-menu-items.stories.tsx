import { AccountMenuItems } from "#/components/layout/account-menu-items";
import { Button } from "#/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuTrigger,
} from "#/components/ui/dropdown-menu";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Layout/Account menu items",
	component: AccountMenuItems,
	render: () => (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button variant="outline">Open account menu</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent>
				<AccountMenuItems />
			</DropdownMenuContent>
		</DropdownMenu>
	),
});

export const Default = meta.story();
