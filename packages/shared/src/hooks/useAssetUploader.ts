import { getImageCanister } from "@core/canisters";
import type { Principal } from "@dfinity/principal";
import { useMutation } from "@tanstack/react-query";

export const useUploadAsset = () => {
  return useMutation({
    mutationFn: async (payload: { asset: string; owner: Principal }) => {
      try {
        const obj = await getImageCanister();
        if (obj) {
          const res = await obj.add_asset(
            {
              ...payload,
              file_name: `${new Date().getTime()}.png`,
            },
            []
          );
          if (res && res.Ok) {
            return res.Ok;
          }
          return null;
        }
      } catch {
        return null;
      }
    },
  });
};
