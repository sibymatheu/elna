import { getBackendCanister, type BackendIDL } from "@core/canisters";
import { useMutation } from "@tanstack/react-query";

type ActionName = keyof BackendIDL._SERVICE;

type Param<T extends ActionName> = {
  actionName: T;
  args: Parameters<BackendIDL._SERVICE[T]>[0]; // assumes only one param
};

export const useAdminActionByName = <T extends ActionName>() => {
  return useMutation({
    mutationFn: async ({ actionName, args }: Param<T>) => {
      try {
        const obj = await getBackendCanister(!1);
        if (obj) {
          const response = await (obj as any)[actionName](args);
          return response;
        }
        return;
      } catch {
        throw "Error";
      }
    },
  });
};
