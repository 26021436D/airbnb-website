import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Chips } from "./Chips";

const FIGMA_URL =
  "https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=234-2568";

const meta = {
  title: "Components/Chips",
  component: Chips,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "Interactive chip button for filtering or selection. Click to toggle selected state." } },
  },
  args: { children: "1", onClick: fn(), selected: false, focused: false },
  argTypes: {
    selected: { control: "boolean" },
    focused: { control: "boolean", description: "Force focus outline for demo" },
    children: { control: "text" },
  },
} satisfies Meta<typeof Chips>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { focused: false },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-chips"));
    await expect(args.onClick).toHaveBeenCalled();
  },
};

export const Selected: Story = {
  args: { selected: true, focused: false },
};

export const Focus: Story = {
  args: { focused: true },
};

/** All states side by side for visual comparison with Figma */
export const AllStates: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", gap: 16, alignItems: "center", padding: 24 }}>
      <Chips {...args}>Default</Chips>
      <Chips {...args} className="ds-chips--selected">Selected</Chips>
    </div>
  ),
};

/** Interactive demo - click to toggle */
export const Interactive: Story = {
  args: {},
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chips");
    await userEvent.click(chip);
  },
};
