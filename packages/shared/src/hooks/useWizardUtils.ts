import type { WizardIDL } from "@core/canisters";
import { QueryKeys } from "@core/types";
import { useQueryClient } from "@tanstack/react-query";

export const useWizardUtils = (isPublic: boolean = !0) => {
  const queryClient = useQueryClient();
  const applyFilter = (
    filterFn: (arg: WizardIDL.WizardDetailsBasicWithCreatorName) => boolean
  ) => {
    queryClient.setQueryData(
      [QueryKeys.WIZARD_DETAIL, isPublic],
      (oldData: Array<WizardIDL.WizardDetailsBasicWithCreatorName>) => {
        return (oldData ?? []).filter(filterFn);
      }
    );
  };

  const applyMap = (
    mapFn: (
      arg: WizardIDL.WizardDetailsBasicWithCreatorName
    ) => WizardIDL.WizardDetailsBasicWithCreatorName
  ) => {
    queryClient.setQueryData(
      [QueryKeys.WIZARDS, isPublic],
      (oldData: Array<WizardIDL.WizardDetailsBasicWithCreatorName>) => {
        return (oldData ?? []).map(mapFn);
      }
    );
  };
  return {
    applyFilter,
    applyMap,
  };
};
