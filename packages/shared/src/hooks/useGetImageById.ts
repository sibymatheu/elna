import { ImageIDL } from "@core/canisters";
import { getImageCanister } from "@core/canisters";
import { QueryKeys } from "@core/types";
import { skipToken, useQuery } from "@tanstack/react-query";
const fetchAsset = async (id: string): Promise<Array<ImageIDL.Asset>> => {
  const obj = await getImageCanister();

  if (obj) {
    try {
      const data = await obj.get_asset(id);

      if (data) {
        return data;
      }
    } catch {
      return [];
    }
  }
  return [];
};
export const useGetImageById = (id: string | undefined) => {
  const { data, isLoading, isFetched } = useQuery({
    queryKey: [QueryKeys.ASSET, id],
    queryFn: id ? () => fetchAsset(id) : skipToken,
    enabled: !!id,
    staleTime: 1000 * 60 * 60,
  });
  return {
    data,
    asset: data && Array.isArray(data) && data.length > 0 ? data[0] : null,
    isLoading,
    isFetched,
  };
};
