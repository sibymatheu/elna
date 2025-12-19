import { Button, Flex, Image } from "@chakra-ui/react";
import Icon404 from "../../assets/404.png";
import { Link } from "@tanstack/react-router";
export const PageNotFound: React.FC = () => {
  return (
    <Flex
      direction={"column"}
      w="100%"
      alignItems={"center"}
      justifyContent={"center"}
      userSelect={"none"}
    >
      <Flex>
        <Image src={Icon404} maxW={250} alt="404" />
      </Flex>
      <Flex fontSize={18} fontWeight={"bold"}>
        Page Not Found
      </Flex>
      <Flex mt={1} opacity={0.6}>
        We couldn't find the page you're looking for.
      </Flex>
      <Flex mt={15}>
        <Button as={Link} to="/">
          View Agents
        </Button>
      </Flex>
    </Flex>
  );
};
