import { getArtemis } from "@core/utils";
export const useArtemis = (): InstanceType<typeof Artemis> => {
  return getArtemis();
};
