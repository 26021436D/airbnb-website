import figma from "@figma/code-connect";
import { Callouts } from "./Callouts";

figma.connect(Callouts, "https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=235-2641", {
  props: {
    calloutType: figma.enum("Type", {
      "Property Highlight": "propertyHighlight",
      "Cancelation": "cancelation",
    }),
    title: figma.string("Title"),
    message: figma.string("Message"),
    status: figma.string("Status"),
    statusLabel: figma.string("Status Label"),
    reservationCode: figma.string("Reservation Code"),
  },
  example: ({ calloutType, title, message, status, statusLabel, reservationCode }) => (
    <Callouts calloutType={calloutType} title={title} message={message} status={status} statusLabel={statusLabel} reservationCode={reservationCode} />
  ),
});
