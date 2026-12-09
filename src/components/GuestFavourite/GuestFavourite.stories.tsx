import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { GuestFavourite } from "./GuestFavourite";

const FIGMA_URL =
  "https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=2428-3393";

const meta = {
  title: "Components/GuestFavourite",
  component: GuestFavourite,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "Property highlight badge showing guest favourite status with rating and reviews." } },
  },
} satisfies Meta<typeof GuestFavourite>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    rating: 4.98,
    reviews: 487,
    description: "One of the most loved homes on Airbnb, according to guests",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-guest-favourite")).toBeInTheDocument();
  },
};

export const CustomRating: Story = {
  args: {
    rating: 4.85,
    reviews: 324,
    description: "Guests love this place!",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-guest-favourite")).toBeInTheDocument();
  },
};

export { GuestFavourite } from "./GuestFavourite";
export type { GuestFavouriteProps } from "./GuestFavourite";
