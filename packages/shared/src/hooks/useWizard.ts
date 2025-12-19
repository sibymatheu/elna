import { WizardIDL } from "@core/canisters";
import { getWizardCanister } from "@core/canisters";
import { skipToken, useQuery, useQueryClient } from "@tanstack/react-query";

import { useMemo } from "react";
import { QueryKeys, type FormattedWizard } from "@core/types";

const fetchWizard = async (
  id: string
): Promise<WizardIDL.WizardDetailsV3 | null> => {
  const obj = await getWizardCanister();
  if (obj) {
    try {
      const data = await obj.getWizard(id);

      if (data && data.length) {
        return data[0];
      }
    } catch {
      return null;
    }
  }
  return null;
};

export const useWizard = (id: string | undefined) => {
  const queryClient = useQueryClient();
  const queryData: Array<FormattedWizard> | undefined =
    queryClient.getQueryData([QueryKeys.WIZARDS, true]);

  const placeholderData = useMemo(() => {
    if (!queryData || !queryData.length) {
      return !1;
    }
    const item = queryData.find((agent) => agent.id === id);
    return item ? item : !1;
  }, [id, queryData]);
  const { data, isLoading, isFetching, refetch } = useQuery({
    enabled: !!id,
    queryKey: [QueryKeys.WIZARD_DETAIL, id],
    queryFn: id ? () => fetchWizard(id) : skipToken,
    placeholderData: placeholderData ? (placeholderData as any) : !1,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: !1,
  });

  const formattedData = useMemo(() => {
    if (!data) return data;
    return {
      ...data,
      isTokenized: !!(data.tokenAddress.length || data.poolAddress.length),
    };
  }, [data]);
  return {
    data: formattedData,
    isLoading,
    isFetching,
    refetch,
  };
};
