import { useAtom } from "jotai";
import { placeholder } from "../state/placeholder";
import { useCallback } from "react";
import type { FormattedWizard } from "@core/types";

const MAX_PLACEHOLDERS = 25;

export const usePlaceholder = () => {
  const [{ data, count }, setter] = useAtom(placeholder);

  const updatePlaceholder = useCallback(
    (data: Array<FormattedWizard>) => {
      try {
        const sliced = data
          .map((item) => ({
            ...item,
            createdAt: Number(item.createdAt),
            updatedAt: Number(item.updatedAt),
            messagesReplied: Number(item.messagesReplied),
            modificationCount: Number(item.modificationCount),
            uniqueUsers: Number(item.uniqueUsers),
          }))
          .slice(0, MAX_PLACEHOLDERS);

        setter((prev) => ({
          ...prev,
          data: sliced as unknown as Array<FormattedWizard>,
          count: data.length,
        }));
      } catch (er) {
        console.warn(er, "Failed to set data");
      }
    },
    [setter]
  );
  return {
    data,
    count,
    MAX_PLACEHOLDERS,
    updatePlaceholder,
  };
};
