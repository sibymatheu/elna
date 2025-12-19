import type { FormattedWizard } from "@core/types";
import { atomWithStorage } from "jotai/utils";
const STORAGE_NAME = "agents_";
type PlaceholderType = {
  data: Array<FormattedWizard>;
  count: number;
  u: number;
};
export const placeholder = atomWithStorage<PlaceholderType>(
  STORAGE_NAME,
  {
    data: [],
    count: 0,
    u: new Date().getTime(),
  },
  undefined,
  {
    getOnInit: true,
  }
);
