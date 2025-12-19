import { useQuery } from "@tanstack/react-query";
import { useWalletState } from "./useWalletState";
import { QueryKeys } from "@core/types";
import { DeveloperIDL, getDeveloperCanister } from "@core/canisters";
const fetchPendingToolsList = async () => {
  try {
    const obj = await getDeveloperCanister(!1);

    if (obj) {
      const res = await obj.getTools();

      if (res) {
        return res;
      }
    }
    return [];
  } catch {
    throw "";
  }
};
export const usePedningTools = () => {
  const { principalId } = useWalletState();
  const { data, isLoading } = useQuery<Array<DeveloperIDL.DeveloperTool>>({
    queryFn: () => fetchPendingToolsList(),
    queryKey: [QueryKeys.ADMIN_TOOLS_LIST, principalId],
    enabled: !!principalId,
    retry: true,
    refetchOnWindowFocus: !0,
  });
  return {
    data: [...(data ?? [])].reverse(),
    isLoading,
  };
};
