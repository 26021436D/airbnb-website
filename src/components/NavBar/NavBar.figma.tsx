import figma from "@figma/code-connect";
import NavBar from "./NavBar";

figma.connect(NavBar, "https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=235-2441", {
  props: {
    variant: figma.enum("Variant", {
      "Main": "main",
      "Stays": "stays",
      "Expanded": "expanded",
    }),
    hideSearch: figma.boolean("Hide Search"),
  },
  example: ({ variant, hideSearch }) => (
    <NavBar variant={variant} hideSearch={hideSearch} />
  ),
});
