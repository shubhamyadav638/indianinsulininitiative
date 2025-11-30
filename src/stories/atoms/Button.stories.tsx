import type { Meta, StoryObj } from "@storybook/react";
import Button from "../../components/atoms/Button";

const meta: Meta<typeof Button> = {
  title: "Atoms/Button",
  component: Button
};
export default meta;

type Story = StoryObj<typeof Button>;

export const Default: Story = {
  args: { children: "Default Button" }
};

export const Primary: Story = {
  args: { children: "Primary Button", variant: "primary" }
};

export const Disabled: Story = {
  args: { children: "Disabled Button", disabled: true }
};
