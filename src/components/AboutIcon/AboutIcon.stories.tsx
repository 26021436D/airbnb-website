import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { AboutIcon } from "./AboutIcon";

const FIGMA_URL =
  "https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=2425-3297";

const meta = {
  title: "Components/AboutIcon",
  component: AboutIcon,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "Icon component for property features: Medal, Location, Kitchen, and Comments." } },
  },
  argTypes: {
    type: {
      control: "inline-radio",
      options: ["medal", "location", "kitchen", "comments"],
    },
    size: { control: "number" },
  },
} satisfies Meta<typeof AboutIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Medal: Story = {
  args: { type: "medal", size: 45 },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-abouticon")).toBeInTheDocument();
  },
};

export const Location: Story = {
  args: { type: "location", size: 45 },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-abouticon")).toBeInTheDocument();
  },
};

export const Kitchen: Story = {
  args: { type: "kitchen", size: 45 },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-abouticon")).toBeInTheDocument();
  },
};

export const Comments: Story = {
  args: { type: "comments", size: 45 },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-abouticon")).toBeInTheDocument();
  },
};

/** All variants side by side */
export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
      <AboutIcon type="medal" size={45} />
      <AboutIcon type="location" size={45} />
      <AboutIcon type="kitchen" size={45} />
      <AboutIcon type="comments" size={45} />
    </div>
  ),
};

export { AboutIcon } from "./AboutIcon";
export type { AboutIconProps, AboutIconType } from "./AboutIcon";
