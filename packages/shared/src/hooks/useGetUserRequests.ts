import { BackendIDL, getBackendCanister } from "@core/canisters";
import { QueryKeys } from "@core/types";

import { skipToken, useQuery } from "@tanstack/react-query";
import { useWalletState } from "./useWalletState";

const fetchRequests =
  async (): Promise<Array<BackendIDL.DeveloperApproval> | null> => {
    try {
      const obj = await getBackendCanister(!1);
      if (obj) {
        const res = await obj.getUserRequests();
        return res;
      }
      return null;
    } catch {
      throw "Failed to fetch requests";
    }
  };
export const useGetUserRequests = () => {
  const { principalId } = useWalletState();
  const { data, isLoading, refetch } = useQuery({
    queryKey: [QueryKeys.USER_REQUESTS, principalId],
    queryFn: principalId ? () => fetchRequests() : skipToken,
    enabled: !!principalId,
    refetchOnWindowFocus: !0,
    refetchOnReconnect: !0,
    refetchOnMount: !0,
  });

  const isDeveloperAccessRequested =
    data && data.length > 0 && Object.keys(data[data.length - 1].status);

  return {
    isDeveloperAccessRequested:
      isDeveloperAccessRequested && isDeveloperAccessRequested.length > 0,
    status:
      (isDeveloperAccessRequested && isDeveloperAccessRequested[0]) ??
      undefined,
    data: data ?? null,
    isLoading,
    refetch,
  };
};
