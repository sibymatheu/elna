import { getBackendCanister } from "@core/canisters";
import { useMutation } from "@tanstack/react-query";
import type { BackendIDL } from "@core/canisters";

export const useProfileUpdater = () =>
  useMutation({
    mutationFn: async (
      payload: BackendIDL.UserProfile & { mode: "add" | "update" }
    ) => {
      try {
        const obj = await getBackendCanister(!1);
        if (obj) {
          const { mode, ...data } = payload;
          const res =
            await obj[
              mode === "update" ? "updateUserProfile" : "addUserProfile"
            ](data);

          if (res) {
            return res;
          }
        }
        return null;
      } catch {
        return null;
      }
    },
  });
