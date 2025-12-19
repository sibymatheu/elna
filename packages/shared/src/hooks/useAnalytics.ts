import { WizardIDL } from "@core/canisters";
import { getWizardCanister } from "@core/canisters";
import { QueryKeys } from "@core/types";
import { useQuery } from "@tanstack/react-query";

type FormattedAnalytics = {
  [key: string]: WizardIDL.Analytics_V2_External;
};

const fetchAnalytics = async (): Promise<FormattedAnalytics> => {
  const obj = await getWizardCanister();
  if (obj) {
    try {
      const data = (await obj.getAllAnalytics()) as Array<
        [string, WizardIDL.Analytics_V2_External]
      >;
      if (data) {
        const res: FormattedAnalytics = {};
        data.forEach(([key, analytics]) => {
          res[key] = analytics;
        });
        return res;
      }
    } catch {
      return {};
    }
  }
  return {};
};

export const useAnalytics = () => {
  const { data, isLoading } = useQuery({
    queryKey: [QueryKeys.ANALYTICS],
    queryFn: () => fetchAnalytics(),
    staleTime: 60 * 1000 * 30,
  });
  return {
    data,
    isLoading,
  };
};
