import { Box, SimpleGrid } from "@chakra-ui/react";
import {
  CoveredLoader,
  NoDataFound,
  ToolCard,
  useDeveloperTools,
} from "@core/shared";

export const ToolsSection: React.FC = () => {
  const { data, isLoading } = useDeveloperTools();
  return (
    <Box w="100%">
      {isLoading && <CoveredLoader />}
      {!isLoading && (
        <SimpleGrid
          opacity={{ base: 1 }}
          templateColumns={{
            base: "repeat(2, 1fr)",
            md: "repeat(3, 1fr)",
            lg: "repeat(4, 1fr)",
            xl: "repeat(4, 1fr)",
            extraLarge: "repeat(6, 1fr)",
          }}
          gap={4}
        >
          {data?.map((tool) => {
            return <ToolCard {...tool} id={tool.id} />;
          })}
        </SimpleGrid>
      )}
      {!isLoading && (!data || !data.length) && <NoDataFound />}
    </Box>
  );
};
