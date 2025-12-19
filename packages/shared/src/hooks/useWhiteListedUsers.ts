import { useQuery } from "@tanstack/react-query";
import { useWalletState } from "./useWalletState";
import { QueryKeys } from "@core/types";
import { getBackendCanister } from "@core/canisters";
import type { Principal } from "@dfinity/principal";
const fetchWhiteListedUsers = async () => {
  try {
    const obj = await getBackendCanister(!1);

    if (obj) {
      const res = await obj.getWhitelistedUser();

      if (res) {
        return res;
      }
    }
    return [];
  } catch {
    throw "";
  }
};
export const useWhiteListedUsers = () => {
  const { principalId } = useWalletState();

  const { data, isLoading, refetch } = useQuery<Array<Principal>>({
    queryFn: () => fetchWhiteListedUsers(),
    queryKey: [QueryKeys.WHITE_LISTED_USERS, principalId],
    enabled: !!principalId,
    retry: true,
    refetchOnWindowFocus: !0,
  });
  return {
    data,
    isLoading,
    refetch,
  };
};
