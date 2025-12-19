import { getDeveloperCanister } from "@core/canisters";
import { useMutation } from "@tanstack/react-query";

export const useToolStatus = (id: string) => {
  return useMutation({
    mutationFn: async (isApprove: boolean = !1) => {
      try {
        const obj = await getDeveloperCanister(!1);
        if (obj) {
          const res =
            await obj[
              !isApprove ? "rejectDeveloperTool" : "approvePendingDeveloperTool"
            ](id);
          if (res) {
            return res;
          }
        }
      } catch {
        return !1;
      }
    },
  });
};
