import { chakra, Flex, Link, SkeletonText, Tooltip } from "@chakra-ui/react";
import {
  useWizard,
  ElnaAvatar,
  useGetImageById,
  AnalyzeColor,
  Logo,
} from "@core/shared";
import { useChatConfig } from "../../hooks/useConfig";
import { Helmet } from "react-helmet";
import { generatePageTitle } from "@core/utils";

export const ChatHeader: React.FC = () => {
  const { agentId, pickColor, isEmbedded } = useChatConfig();
  const { data, isLoading } = useWizard(agentId);
  const { asset } = useGetImageById(data?.avatar);

  return (
    <Flex
      direction={"row"}
      gap={3}
      p={3}
      borderBottom={"solid 1px"}
      borderBottomColor={"theme.secondary"}
      alignItems={"center"}
    >
      {pickColor && <AnalyzeColor image={asset?.asset ?? ""} />}
      <Flex justifyContent={"center"} alignItems={"center"}>
        <Flex display={"inline-flex"} position={"relative"}>
          <ElnaAvatar assetId={data?.avatar} boxSize={"50px"} />
          {!isEmbedded && (
            <Helmet>
              <title>{generatePageTitle(`Chat with ${data?.name}`)}</title>
            </Helmet>
          )}
          {isEmbedded && (
            <Flex
              position={"absolute"}
              boxSize={"25px"}
              bg="theme.background"
              right={"-8px"}
              borderRadius={"50%"}
              bottom={0}
              as={Link}
              href={`https://dapp.elna.ai/chat/${agentId}`}
              target="_blank"
            >
              <Logo type="square" w="100%" h="100%" />
            </Flex>
          )}
        </Flex>
      </Flex>
      <Flex direction={"column"} h="100%" justifyContent={"center"}>
        <Flex fontSize={18} fontWeight={"500"} lineHeight={"20px"}>
          <SkeletonText noOfLines={1} isLoaded={!isLoading} minW={100}>
            {data?.name}
          </SkeletonText>
        </Flex>
        <Flex fontSize={13} opacity={0.6} mt={2} lineHeight={"13px"}>
          <SkeletonText isLoaded={!isLoading} noOfLines={1}>
            <Tooltip label={data?.description}>
              <chakra.span
                overflow={"hidden"}
                whiteSpace={"nowrap"}
                textOverflow={"ellipsis"}
                maxW={"200"}
                display={"inline-block"}
              >
                {data?.description}
              </chakra.span>
            </Tooltip>
          </SkeletonText>
        </Flex>
      </Flex>
    </Flex>
  );
};
