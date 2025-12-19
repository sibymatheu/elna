import { Box, Flex, SimpleGrid } from "@chakra-ui/react";

import {
  AgentCard,
  CoveredLoader,
  Filter,
  NoDataFound,
  PageBanner,
  useWalletState,
} from "@core/shared";
import { useWizards } from "@core/shared";
import { useCallback, useState } from "react";
import { Helmet } from "react-helmet";
import { FaFire } from "react-icons/fa";
import {
  WizardFilterOptions,
  WizardSortOptions,
  type GetWizardOptions,
} from "@core/types";
import { generatePageTitle } from "@core/utils";

export const AgentMarketplace: React.FC = () => {
  const [filter, set] = useState<Partial<GetWizardOptions>>({
    sortBy: WizardSortOptions.updatedAt,
    filterBy: WizardFilterOptions.all,
  });

  const { data, isLoading } = useWizards(filter);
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
    <>
      <Helmet>
        <title>{generatePageTitle("Marketplace")}</title>
      </Helmet>
      <Box w="100%">
        <Box w="100%" mb={3}>
          <Flex direction={"column"} pb={2}>
            <PageBanner
              title="Specialized AI agents"
              description="Each skilled in their own field - a Travel Guide, a Fitness Coach, a
        Masterful Storyteller, et al."
              icon={FaFire}
            />
            <Flex mt={5}>
              <Filter applyFilter={applyFilter} />
            </Flex>
          </Flex>
        </Box>
        <Box w="100%">
          {!data.length && !isLoading && <NoDataFound />}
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
            {isLoading && <CoveredLoader />}
            {/* {placeholderCount > 0 && (
            <>
              {Array.from(new Array(placeholderCount)).map((_, index) => {
                return <AgentCardSkeleton key={index} />;
              })}
            </>
          )} */}
          </SimpleGrid>
        </Box>
      </Box>
    </>
  );
};
