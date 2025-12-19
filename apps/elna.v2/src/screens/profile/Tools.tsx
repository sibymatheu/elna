import { Box, Button, Flex, SimpleGrid, useDisclosure } from "@chakra-ui/react";
import {
  CoveredLoader,
  NoDataFound,
  PageBanner,
  ToolCard,
  useDeveloperTools,
  useGetUserRequests,
  useRole,
} from "@core/shared";
import { Link } from "@tanstack/react-router";
import { FaTools } from "react-icons/fa";
import { DeveloperRequestForm } from "../../components/DeveloperRquestForm";

export const ToolsPage: React.FC = () => {
  const { data, isLoading } = useDeveloperTools(!0);
  const { isDeveloper, isFetchingRoles } = useRole();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { isDeveloperAccessRequested, status } = useGetUserRequests();
  return (
    <Box>
      <Flex w="100%">
        <Flex>
          <PageBanner
            title="Tools"
            description="List Your tools and integrate with agents."
            icon={FaTools}
          />
        </Flex>
        <Flex flex={"auto"} justifyContent={"flex-end"}>
          {isDeveloper && !isFetchingRoles && (
            <Button as={Link} to={`/list-your-tool`}>
              List your tool
            </Button>
          )}
          <DeveloperRequestForm isOpen={isOpen} onClose={onClose} />
          {!isDeveloper && !isFetchingRoles && !isDeveloperAccessRequested && (
            <Button onClick={onOpen}>Request Developer Access</Button>
          )}

          {!isDeveloper && !isFetchingRoles && isDeveloperAccessRequested && (
            <Button isDisabled>Developer Access Requested - {status}</Button>
          )}
        </Flex>
      </Flex>
      <Box w="100%" mt={5}>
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
              return <ToolCard isMyTool {...tool} id={tool.id} key={tool.id} />;
            })}
          </SimpleGrid>
        )}
        {!isLoading && (!data || !data.length) && <NoDataFound />}
      </Box>
    </Box>
  );
};
