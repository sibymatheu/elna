import { getWizardCanister } from "@core/canisters";
import type { VisibilityType, WizardFormInputs } from "@core/types";
import { useMutation } from "@tanstack/react-query";

export const useAddWizard = () => {
  return useMutation({
    mutationFn: async (
      payload: Omit<WizardFormInputs, "visibility"> & {
        visibility: VisibilityType;
      }
    ) => {
      try {
        const obj = await getWizardCanister(!1);
        if (obj) {
          if (payload.isEditMode) {
            const { id, modelDetails, ...args } = payload;
            const response = await obj.updateWizard(
              id,
              args,
              modelDetails && modelDetails.length > 0 ? modelDetails : []
            );
            return response;
          } else {
            const response = await obj.addWizard(payload);
            return response;
          }
        }
      } catch {
        return null;
      }
    },
  });
};
