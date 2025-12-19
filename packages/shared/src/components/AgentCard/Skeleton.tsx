import {
  Flex,
  Card,
  CardBody,
  chakra,
  SkeletonText,
  Skeleton,
} from "@chakra-ui/react";

export const AgentCardSkeleton: React.FC = () => {
  return (
    <Card
      w="100%"
      data-group
      p={0}
      _hover={{
        bg: "#7c7f02",
        borderColor: "#7c7f02 !important",
        boxShadow: `0px 0px 0px 6px #7c7f02 !important`,
      }}
      transition={"all ease .2s"}
    >
      <CardBody p={"0 !important"} m={0} position={"relative"} zIndex={1}>
        <Flex direction={"column"}>
          <Flex direction={"column"} mt={3}>
            <Flex justifyContent={"center"} alignItems={"center"} mt={3}>
              <Skeleton
                boxSize={"60px"}
                bg="theme.background"
                borderRadius={"50%"}
              />
            </Flex>

            <Flex justifyContent={"center"} mt={5}>
              <chakra.span
                overflow={"hidden"}
                whiteSpace={"nowrap"}
                maxWidth={"80%"}
                textOverflow={"ellipsis"}
                fontWeight={"bold"}
              >
                <SkeletonText w={50} h={15} noOfLines={1} />
              </chakra.span>
            </Flex>
            <Flex justifyContent={"center"}>
              <chakra.span
                overflow={"hidden"}
                whiteSpace={"nowrap"}
                maxWidth={"80%"}
                textOverflow={"ellipsis"}
              >
                <SkeletonText mt={1} noOfLines={1} w={20} />
              </chakra.span>
            </Flex>
          </Flex>
          <Flex direction={"column"} mt={6} opacity={0.5}>
            <Flex
              direction={"row"}
              gap={2}
              justifyContent={"space-between"}
              transition={"all ease .2s"}
              p={2}
              fontSize={12}
            >
              <Flex alignItems={"center"}>
                <SkeletonText w={5} noOfLines={1} />
              </Flex>
              <Flex>
                <SkeletonText w={8} noOfLines={1} />
              </Flex>
            </Flex>
          </Flex>
        </Flex>
      </CardBody>
    </Card>
  );
};
