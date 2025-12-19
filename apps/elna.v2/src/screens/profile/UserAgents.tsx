import { Box, SimpleGrid } from "@chakra-ui/react";
import { AgentCard, CoveredLoader, PageBanner, useWizards } from "@core/shared";
import { useProfileContext } from "../../hooks/useProfileContext";
import { NoAgents } from "./NoAgents";
import { WizardFilterOptions, WizardSortOptions } from "@core/types";
import { ProfileActions } from "./Actions";
import { FaFire } from "react-icons/fa";

export const UserAgents: React.FC = () => {
  const { principalId, isOwner } = useProfileContext();
  const { data, isLoading } = useWizards(
    {
      filterBy: WizardFilterOptions.user,
      userId: principalId,
      usePlaceholderData: !1,
      sortBy: WizardSortOptions.createAt,
    },
    isOwner ? 1 : 0
  );

  return (
    <Box w="100%">
      <Box w="100%" mb={5}>
        {data && data.length > 0 && (
          <PageBanner
            title="Specialized AI agents"
            description="Each skilled in their own field - a Travel Guide, a Fitness Coach, a
                Masterful Storyteller, et al."
            icon={FaFire}
          />
        )}
      </Box>
      {isLoading && (
        <Box w="100%">
          <CoveredLoader />
        </Box>
      )}
      {!isLoading && (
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
              enableSettings
              isOwner={isOwner}
              key={item.id + Number(item.createdAt)}
              {...item}
            />
          ))}
        </SimpleGrid>
      )}
      {!isLoading && (!data || !data.length) && <NoAgents isOwner={isOwner} />}
      <ProfileActions />
    </Box>
  );
};
