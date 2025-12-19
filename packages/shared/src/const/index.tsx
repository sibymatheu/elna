import { WizardFilterOptions, WizardSortOptions } from "@core/types";
import { BsFillBrightnessLowFill } from "react-icons/bs";

export const SORT_OPTIONS = [
  {
    name: "Updated at",
    value: WizardSortOptions.updatedAt,
  },
  {
    name: "Popularity",
    value: WizardSortOptions.popularity,
  },
];
export const FILTER_OPTIONS = [
  {
    name: "All",
    value: WizardFilterOptions.all,
  },
  {
    name: "Tokenized",
    value: WizardFilterOptions.tokenized,
    icon: BsFillBrightnessLowFill,
  },
  {
    name: "My Agents",
    value: WizardFilterOptions.user,
    hideForGuestUsers: true,
  },
];
