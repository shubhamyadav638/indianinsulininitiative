import type { Meta, StoryObj } from "@storybook/react";
import ChevronDownIcon from "../../components/atoms/ChevronDownIcon";

const meta: Meta<typeof ChevronDownIcon> = {
  title: "Atoms/ChevronDownIcon",
  component: ChevronDownIcon,
};

export default meta;

type Story = StoryObj<typeof ChevronDownIcon>;

export const Default: Story = {};
