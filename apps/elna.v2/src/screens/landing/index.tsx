import { Box, SimpleGrid } from "@chakra-ui/react";
import { Banner } from "../../components/Banner";

import {
  AgentCard,
  AgentCardSkeleton,
  Filter,
  NoDataFound,
  useWalletState,
} from "@core/shared";
import { useWizards } from "@core/shared";
import { useCallback, useState } from "react";
import {
  WizardFilterOptions,
  WizardSortOptions,
  type GetWizardOptions,
} from "@core/types";
import { Helmet } from "react-helmet";
import { generatePageTitle } from "@core/utils";

export const LandingPage: React.FC = () => {
  const [filter, set] = useState<Partial<GetWizardOptions>>({
    sortBy: WizardSortOptions.updatedAt,
    filterBy: WizardFilterOptions.all,
  });

  const { data, placeholderCount } = useWizards(filter);
  const { principalId } = useWalletState();
  const applyFilter = useCallback(
    (val: Partial<GetWizardOptions>) => {
      set((prev) => ({
        ...prev,
        ...val,
        userId: val.filterBy === WizardFilterOptions.user ? principalId : "",
      }));
    },
    [principalId]
  );
  return (
    <Box w="100%">
      <Helmet>
        <title>{generatePageTitle()}</title>
      </Helmet>
      <Banner>
        <Filter applyFilter={applyFilter} />
      </Banner>

      <Box w="100%">
        {!data.length && !placeholderCount && <NoDataFound />}
        <SimpleGrid
          opacity={{ base: 1 }}
          templateColumns={{
            base: "repeat(2, 1fr)",
            md: "repeat(3, 1fr)",
            lg: "repeat(5, 1fr)",
            xl: "repeat(7, 1fr)",
            extraLarge: "repeat(8, 1fr)",
          }}
          gap={4}
        >
          {data.map((item) => (
            <AgentCard
              isOwner={!!(principalId && item.userId === principalId)}
              key={item.id + Number(item.createdAt)}
              {...item}
            />
          ))}

          {placeholderCount > 0 && (
            <>
              {Array.from(new Array(placeholderCount)).map((_, index) => {
                return <AgentCardSkeleton key={index} />;
              })}
            </>
          )}
        </SimpleGrid>
      </Box>
    </Box>
  );
};
