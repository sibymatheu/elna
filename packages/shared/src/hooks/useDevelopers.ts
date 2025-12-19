import { useQuery } from "@tanstack/react-query";
import { useWalletState } from "./useWalletState";
import { QueryKeys } from "@core/types";
import { BackendIDL, getBackendCanister } from "@core/canisters";
const fetchDevelopersList = async () => {
  try {
    const obj = await getBackendCanister(!1);

    if (obj) {
      const res = await obj.getDevelopers();

      if (res) {
        return res;
      }
    }
    return [];
  } catch {
    throw "";
  }
};
export const useDevelopers = () => {
  const { principalId } = useWalletState();

  const { data, isLoading } = useQuery<Array<BackendIDL.Developer>>({
    queryFn: () => fetchDevelopersList(),
    queryKey: [QueryKeys.DEVELOPERS, principalId],
    enabled: !!principalId,
    retry: true,
    refetchOnWindowFocus: !0,
  });
  return {
    data: [...(data ?? [])].reverse(),
    isLoading,
  };
};
