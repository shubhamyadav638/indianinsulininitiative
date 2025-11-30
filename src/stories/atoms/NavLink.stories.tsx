import type { Meta, StoryObj } from "@storybook/react";
import NavLink from "../../components/atoms/NavLink";

const meta: Meta<typeof NavLink> = {
  title: "Atoms/NavLink",
  component: NavLink,
};
export default meta;

type Story = StoryObj<typeof NavLink>;

export const Default: Story = {
  args: { href: "/", label: "Home" }
};
