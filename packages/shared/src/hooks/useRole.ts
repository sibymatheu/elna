import { getBackendCanister } from "@core/canisters";
import { useMutation } from "@tanstack/react-query";
import { useWalletState } from "./useWalletState";

const fetchRole = async (): Promise<[boolean, boolean]> => {
  try {
    const obj = await getBackendCanister(!1);
    if (obj) {
      const [isDev, isAdmin] = await Promise.all([
        obj.isDeveloper(),
        obj.isUserAdmin(),
      ]);

      return [
        typeof isDev === "boolean" ? isDev : !1,
        typeof isAdmin === "boolean" ? isAdmin : !1,
      ];
    }

    return [!1, !1];
  } catch {
    return [!1, !1];
  }
};

export const useFetchUserRole = () => {
  const { update } = useWalletState();
  return useMutation({
    mutationFn: fetchRole,
    onSuccess: ([isDeveloper, isAdmin]) => {
      update({
        isDeveloper: isDeveloper,
        isAdmin: isAdmin,
        isFetchingRoles: !1,
      });
    },
  });
};

export const useRole = () => {
  const { isDeveloper, isAdmin, isFetchingRoles } = useWalletState();
  return {
    isDeveloper,
    isAdmin,
    isFetchingRoles,
  };
};
