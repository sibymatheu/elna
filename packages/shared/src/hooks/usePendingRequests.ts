import { useQuery } from "@tanstack/react-query";
import { useWalletState } from "./useWalletState";
import { QueryKeys } from "@core/types";
import { BackendIDL, getBackendCanister } from "@core/canisters";
const fetchPendingDevelopersList = async () => {
  try {
    const obj = await getBackendCanister(!1);

    if (obj) {
      const res = await obj.getPendingDevelopers();

      if (res) {
        return res;
      }
    }
    return [];
  } catch {
    throw "";
  }
};
export const usePedningDevelopers = () => {
  const { principalId } = useWalletState();

  const { data, isLoading } = useQuery<Array<BackendIDL.DeveloperApproval>>({
    queryFn: () => fetchPendingDevelopersList(),
    queryKey: [QueryKeys.DEVELOPERS, principalId],
    enabled: !!principalId,
    retry: true,
    refetchOnWindowFocus: !0,
  });
  return {
    data: (data && data.length > 0 ? [...data] : []).reverse(),
    isLoading,
  };
};
