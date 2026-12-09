import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Card } from "./Card";

const FIGMA_URL =
  "https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/?node-id=238-2378";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "A card displays information and actions on a single topic in a compact and visually appealing format." } },
  },
  argTypes: {
    cardType: {
      control: "select",
      options: ["default", "sleep", "reservation", "confirmation", "discount", "map"],
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    cardType: "default",
    title: "Groveland, California",
    subtitle: "Yosemite National Park",
    dates: "Oct 23 - 28",
    price: "$289",
    rating: 4.91,
    showPreview: false,
    onFavorite: fn(),
    onClick: fn(),
  },
  argTypes: {
    showPreview: { control: "boolean", description: "Toggle preview image" },
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    await expect(card).toBeInTheDocument();
    const fav = canvas.getByTestId("ds-card-favorite");
    await userEvent.click(fav);
    await expect(args.onFavorite).toHaveBeenCalledTimes(1);
    await userEvent.click(card);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Sleep: Story = {
  args: {
    cardType: "sleep",
    title: "Bedroom 2",
    subtitle: "2 single beds",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
  },
};

export const Reservation: Story = {
  args: {
    cardType: "reservation",
    originalPrice: "$500",
    price: "$440",
    rating: 4.99,
    reviews: 337,
    lineItems: [
      { label: "500 x 5 nights", amount: "$2,500" },
      { label: "Long stay discount", amount: "-$300", discount: true },
      { label: "Cleaning fee", amount: "$200" },
      { label: "Service fee", amount: "$0" },
    ],
    totalLabel: "Total before taxes",
    totalAmount: "$2,400",
    onFavorite: fn(),
    onReserve: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
    const reserve = canvas.getByTestId("ds-button");
    await userEvent.click(reserve);
    await expect(args.onReserve).toHaveBeenCalledTimes(1);
  },
};

export const Confirmation: Story = {
  args: {
    cardType: "confirmation",
    subtitle: "Entire cabin",
    title: "Glacier Pines Cabin (New Hot Tub Installed!)",
    rating: 4.66,
    reviews: 110,
    isSuperhost: true,
    lineItems: [
      { label: "500 x 5 nights", amount: "$2,500" },
      { label: "Long stay discount", amount: "$2,500" },
      { label: "Cleaning fee", amount: "$200" },
      { label: "Service fee", amount: "$0" },
    ],
    totalLabel: "Total (USD)",
    totalAmount: "$2,400",
    onFavorite: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
    const fav = canvas.getByTestId("ds-card-favorite");
    await userEvent.click(fav);
    await expect(args.onFavorite).toHaveBeenCalledTimes(1);
  },
};

export const Discount: Story = {
  args: {
    cardType: "discount",
    title: "Private room in San Francisco",
    subtitle: "Private Room & Balcony-Connected...",
    dates: "1 queen bed",
    price: "$200",
    originalPrice: "$289",
    rating: 4.91,
    reviews: 484,
    isSuperhost: true,
    showPreview: false,
    onFavorite: fn(),
  },
  argTypes: {
    showPreview: { control: "boolean", description: "Toggle preview image" },
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
    const fav = canvas.getByTestId("ds-card-favorite");
    await userEvent.click(fav);
    await expect(args.onFavorite).toHaveBeenCalledTimes(1);
  },
};

export const Map: Story = {
  args: {
    cardType: "map",
    title: "Groveland, California",
    price: "$289",
    dates: "Apr 17-22",
    rating: 4.91,
    onFavorite: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
    const fav = canvas.getByTestId("ds-card-favorite");
    await userEvent.click(fav);
    await expect(args.onFavorite).toHaveBeenCalledTimes(1);
  },
};

export { Card } from "./Card";
export type { CardProps } from "./Card";
