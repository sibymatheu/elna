import { getDeveloperCanister } from "@core/canisters";
import type { ToolFormInputs } from "@core/types";
import { useMutation } from "@tanstack/react-query";

export const useToolSubmisson = () => {
  return useMutation({
    mutationFn: async (payload: ToolFormInputs) => {
      try {
        const obj = await getDeveloperCanister(!1);
        if (obj) {
          const res = await obj.requestToolSubmission(payload);
          if (res) {
            return res;
          }
        }
        return !1;
      } catch {
        throw "Failed to submit tool";
      }
    },
  });
};
