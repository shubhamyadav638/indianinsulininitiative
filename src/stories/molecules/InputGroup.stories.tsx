import type { Meta, StoryObj } from "@storybook/react";
import InputGroup from "../../components/molecules/InputGroup";

const meta: Meta<typeof InputGroup> = {
  title: "Molecules/InputGroup",
  component: InputGroup
};
export default meta;

type Story = StoryObj<typeof InputGroup>;

export const Default: Story = {
  args: {
    id: "email",
    label: "Email",
    placeholder: "Enter your email"
  }
};

export const WithValue: Story = {
  args: {
    id: "username",
    label: "Username",
    value: "Rahul"
  }
};

export const WithError: Story = {
  args: {
    id: "password",
    label: "Password",
    error: "Password is too short"
  }
};
