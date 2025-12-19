import { BackendIDL, getBackendCanister } from "@core/canisters";
import { QueryKeys } from "@core/types";
import { Principal } from "@dfinity/principal";
import { skipToken, useQuery } from "@tanstack/react-query";

const fetchProfile = async (
  id: string
): Promise<BackendIDL.UserProfile | null> => {
  try {
    const obj = await getBackendCanister();
    if (obj) {
      const res = obj.getUserProfile(Principal.fromText(id));
      return res;
    }
    return null;
  } catch {
    return null;
  }
};
export const useGetProfile = (id: string | undefined) => {
  const { data, isLoading, refetch } = useQuery({
    queryKey: [QueryKeys.PROFILE, id],
    queryFn: id ? () => fetchProfile(id) : skipToken,
    enabled: !!id,
    staleTime: 60 * 1000,
  });

  return {
    data: data ?? null,
    isLoading,
    refetch,
  };
};
