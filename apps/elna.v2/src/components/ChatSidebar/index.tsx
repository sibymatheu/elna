import { Flex, chakra, Link } from "@chakra-ui/react";
import { ExapndableText, useWizard } from "@core/shared";
import { Link as TanstackLink, useParams } from "@tanstack/react-router";

import { AgentShare } from "../Share";
import { shortenPrincipalId } from "@core/utils";
export const ChatSidebar: React.FC = () => {
  const { id } = useParams({ from: "/chat/$id" });
  const { data } = useWizard(id);

  return (
    <Flex
      position={"absolute"}
      inset={0}
      overflow={"hidden"}
      direction={"column"}
      p={5}
    >
      <Flex direction={"column"}>
        <Flex w="100%">
          <AgentShare agentId={id} />
        </Flex>
        <Flex mt={5}>
          <chakra.span fontSize={20} fontWeight={"bold"}>
            {data?.name}
          </chakra.span>
        </Flex>
        <Flex>
          Created by :
          <Link
            as={TanstackLink}
            color="theme.green.500"
            to={`/profile/${data?.userId}`}
            ml={1}
            textDecoration={"underline"}
          >
            {shortenPrincipalId(data?.userId ?? "")}
          </Link>
        </Flex>
      </Flex>
      <Flex flex={"auto"} position={"relative"} mt={1}>
        <Flex
          position={"absolute"}
          inset={0}
          overflowY={"auto"}
          className="cs"
          fontSize={13}
          opacity={0.6}
        >
          <ExapndableText text={data?.biography ?? ""} />
        </Flex>
      </Flex>
    </Flex>
  );
};
