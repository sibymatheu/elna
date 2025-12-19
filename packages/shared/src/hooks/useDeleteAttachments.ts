import { getRagCanister } from "@core/canisters";
import { useMutation } from "@tanstack/react-query";

export const useDeleteAttachments = (id: string) => {
  return useMutation({
    mutationFn: async () => {
      try {
        const obj = await getRagCanister(!1);
        if (obj) {
          const response = obj.delete_collection_from_db(id);
          return response;
        }
        return;
      } catch {
        return null;
      }
    },
  });
};
