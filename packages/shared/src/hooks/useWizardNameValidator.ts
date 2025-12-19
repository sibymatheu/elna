import { useMutation } from "@tanstack/react-query";
import { getWizardCanister } from "@core/canisters";

export const useWizardNameValidator = () => {
  return useMutation({
    mutationFn: async (name: string): Promise<boolean> => {
      try {
        const obj = await getWizardCanister(!1);
        if (obj) {
          const response = await obj.isWizardNameValid(name);

          return response;
        }
        throw "Error";
      } catch {
        return !1;
      }
    },
  });
};
