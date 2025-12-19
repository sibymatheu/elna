import { getBackendCanister } from "@core/canisters";
import { useMutation } from "@tanstack/react-query";

export const useUpdateDeveloperAccess = () => {
  return useMutation({
    mutationFn: async ({
      method = "approvePendingDeveloper",
      id: id,
    }: {
      id: string;
      method:
        | "revokeDeveloperAccess"
        | "approvePendingDeveloper"
        | "enableDeveloperAccess"
        | "rejectPendingDeveloper";
    }) => {
      try {
        const obj = await getBackendCanister(!1);
        if (obj) {
          const res = await obj[method](id);

          return res;
        } else {
          throw "";
        }
      } catch {
        throw "Failed to update status";
      }
    },
  });
};
