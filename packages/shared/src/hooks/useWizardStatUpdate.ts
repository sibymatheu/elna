import { getWizardCanister } from "@core/canisters";
import { QueryKeys } from "@core/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import noop from "lodash/noop";

export enum AnalyticsType {
  "message" = "message",
  "knowledge" = "knowledge",
}
export const useWizardStatUpdate = (id: string) => {
  const quueryClient = useQueryClient();
  return useMutation({
    retry: 3,
    retryDelay: 0,
    mutationFn: async (type: AnalyticsType) => {
      try {
        const obj = await getWizardCanister();
        if (obj) {
          if (type === AnalyticsType.message) {
            await obj.updateMessageAnalytics(id);
          }
          if (type === AnalyticsType.knowledge) {
            await obj.updateKnowledgeAnalytics();
          }
          quueryClient.invalidateQueries({ queryKey: [QueryKeys.ANALYTICS] });
        }
      } catch {
        noop();
      }
    },
  });
};
