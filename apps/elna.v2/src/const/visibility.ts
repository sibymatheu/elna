import { VisibilityOptions } from "@core/types";

export const VISIBILITY_OPTIONS = [
  {
    name: "Public",
    desc: "Anyone can chat",
    value: VisibilityOptions.publicVisibility,
  },
  {
    name: "Unlisted",
    desc: "Anyone with link can chat",
    value: VisibilityOptions.unlistedVisibility,
  },
  {
    name: "Private",
    desc: "Only you can chat",
    value: VisibilityOptions.privateVisibility,
  },
];
