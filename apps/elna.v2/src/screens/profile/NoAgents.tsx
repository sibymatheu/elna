import { Button, Flex } from "@chakra-ui/react";
import { NoDataFound } from "@core/shared";
import { Link } from "@tanstack/react-router";

export const NoAgents: React.FC<{ isOwner: boolean }> = ({ isOwner }) => {
  if (!isOwner) return <NoDataFound />;
  return (
    <Flex
      minH={"30vh"}
      w="100%"
      justifyContent={"center"}
      alignItems={"center"}
      direction={"column"}
    >
      <Flex mb={2} textStyle={"info"}>
        Create your first AI Agent
      </Flex>
      <Flex>
        <Button as={Link} to="/agent/new">
          Create Agent
        </Button>
      </Flex>
    </Flex>
  );
};
