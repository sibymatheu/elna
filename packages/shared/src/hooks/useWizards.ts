import { useMemo } from "react";
import { WizardIDL, getWizardCanister } from "@core/canisters";

import { useQuery } from "@tanstack/react-query";
import {
  type FormattedWizard,
  type GetWizardOptions,
  QueryKeys,
  WizardFilterOptions,
  WizardSortOptions,
} from "@core/types";
import { useAnalytics, useWalletState } from "..";
import { usePlaceholder } from "./usePlaceholder";

const fetchPublicWizards = async (): Promise<
  Array<WizardIDL.WizardDetailsBasicWithCreatorName>
> => {
  const obj = await getWizardCanister();
  if (obj) {
    try {
      const data = await obj.getWizards();
      if (data) {
        return data;
      }
    } catch {
      return [];
    }
  }
  return [];
};

const fetchPrivateWizards = async (
  id: string
): Promise<Array<WizardIDL.WizardDetailsBasicWithCreatorName>> => {
  const obj = await getWizardCanister(!1);
  if (obj) {
    try {
      const data = await obj.getUserWizards(id);
      if (data) {
        return data;
      }
    } catch {
      return [];
    }
  }
  return [];
};

const fetchAllWizards = async (): Promise<
  Array<WizardIDL.WizardDetailsBasicWithCreatorName>
> => {
  try {
    const obj = await getWizardCanister(!1);
    if (obj) {
      const data = await obj.getAllWizards();
      if (data) {
        return data;
      }
    }
  } catch {
    return [];
  }

  return [];
};

const DEFAULT_OPTIONS = {
  sortBy: WizardSortOptions.updatedAt,
  filterBy: WizardFilterOptions.all,
  usePlaceholderData: true,
};

export const useWizards = (
  filter: Partial<GetWizardOptions> = {},
  isPublicWizards: number = 0
) => {
  // isPublicWizards = 0 ->public , 1 = private , -1 all wizards
  const { principalId } = useWalletState();
  const options = { ...DEFAULT_OPTIONS, ...filter };
  const { data: analytics, isLoading: analyticsLoading } = useAnalytics();
  const {
    data: placeholderData,
    count,
    updatePlaceholder,
    MAX_PLACEHOLDERS,
  } = usePlaceholder();
  const { data, isLoading, isPlaceholderData } = useQuery({
    queryKey: [QueryKeys.WIZARDS, isPublicWizards],
    queryFn: () =>
      isPublicWizards === 0
        ? fetchPublicWizards()
        : isPublicWizards === 1
          ? fetchPrivateWizards(principalId)
          : fetchAllWizards(),
    ...(isPublicWizards === 0 &&
    options.usePlaceholderData &&
    placeholderData &&
    placeholderData.length
      ? { placeholderData }
      : {}),
    enabled: isPublicWizards === 0 || !!principalId,
    refetchOnWindowFocus: !0,
  });

  const SORTED = useMemo(() => {
    if (!data || !Array.isArray(data)) {
      return [];
    }
    let result = data as Array<FormattedWizard>;
    if (analytics) {
      result = result.map((agent) => {
        const _analytics = Object.prototype.hasOwnProperty.call(
          analytics,
          agent.id
        )
          ? analytics[agent.id]
          : {};
        return {
          ...agent,
          ..._analytics,
          isTokenized: !!(
            (agent.tokenAddress && agent.tokenAddress.length) ||
            (agent.poolAddress && agent.poolAddress.length)
          ),
        };
      });
    }

    if (options.filterBy && options.filterBy !== WizardFilterOptions.all) {
      if (options.userId) {
        result = result.filter((item) => item.userId === options.userId);
      }
      if (options.filterBy === WizardFilterOptions.tokenized) {
        result = result.filter(
          (item) => !!(item.poolAddress.length || item.tokenAddress.length)
        );
      }
    }

    if (options.query && options.query.trim()) {
      const queryToFind = options.query.trim().toLocaleLowerCase();

      result = result.filter((item) => {
        return `${item.name}`.toLowerCase().indexOf(queryToFind) > -1;
      });
    }

    if (options.sortBy === WizardSortOptions.popularity) {
      result = result.sort((a, b) => {
        return Number(b.messagesReplied ?? 0) - Number(a.messagesReplied ?? 0);
      });
    }

    if (options.sortBy === WizardSortOptions.updatedAt) {
      result = result.sort((a, b) => Number(b.updatedAt) - Number(a.updatedAt));
    }

    if (options.sortBy === WizardSortOptions.createAt) {
      result = result.sort((a, b) => Number(b.createdAt) - Number(a.createdAt));
    }

    if (
      options.filterBy === WizardFilterOptions.all &&
      !isPlaceholderData &&
      result.length > 0
    ) {
      updatePlaceholder(result);
    }

    return result;
  }, [
    data,
    analytics,
    options.filterBy,
    options.query,
    options.sortBy,
    options.userId,
    isPlaceholderData,
    updatePlaceholder,
  ]);

  return {
    data: SORTED,
    isLoading,
    enablePopularitySort: !analyticsLoading && analytics,

    placeholderCount: isPlaceholderData
      ? count > data.length
        ? Math.min(5, count - data.length)
        : 0
      : !data?.length && isLoading
        ? MAX_PLACEHOLDERS
        : 0,
  };
};
