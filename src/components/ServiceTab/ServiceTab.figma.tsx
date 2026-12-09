import figma from "@figma/code-connect";
import { ServiceTab } from "./ServiceTab";

figma.connect(ServiceTab, "https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=418-3150", {
  props: {
    iconType: figma.enum("Icon", {
      "All": "all",
      "Homes": "homes",
      "Hotels": "hotels",
      "Experiences": "experiences",
      "Services": "services",
    }),
    label: figma.string("Label"),
    status: figma.enum("Status", {
      "Default": "default",
      "Selected": "selected",
      "Hover": "hover",
    }),
  },
  example: ({ iconType, label, status }) => (
    <ServiceTab iconType={iconType} label={label} status={status} />
  ),
});
