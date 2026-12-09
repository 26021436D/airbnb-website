import figma from "@figma/code-connect";
import { Chips } from "./Chips";

figma.connect(Chips, "https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=234-2568", {
  props: {
    selected: figma.boolean("Selected"),
    focused: figma.boolean("Focused"),
    children: figma.string("Label"),
  },
  example: ({ selected, focused, children }) => (
    <Chips selected={selected} focused={focused}>{children}</Chips>
  ),
});
