import {
  Card,
  CardBody,
  chakra,
  Flex,
  Image,
  LinkBox,
  LinkOverlay,
  Skeleton,
  SkeletonText,
} from "@chakra-ui/react";

export const ToolCardSkeleton: React.FC = () => {
  return (
    <Card as={LinkBox} data-group transition={"all ease .2s"}>
      <CardBody px={0} py={0}>
        <Flex direction={"column"}>
          <Flex position={"relative"} bg="theme.primary">
            <Skeleton>
              <Image
                fallbackSrc="https://beta.elna.ai/assets/placeholder-tools-32ad97de.webp"
                borderTopRightRadius={7}
                borderTopLeftRadius={7}
              />
            </Skeleton>
            <chakra.span
              position={"absolute"}
              bottom={0}
              left={0}
              bg="theme.primary"
              fontSize={13}
              py={1}
              display={"inline-flex"}
              justifyContent={"center"}
              alignItems={"center"}
              px="10px"
              opacity={0.8}
            >
              <SkeletonText w="50px" noOfLines={1} />
            </chakra.span>
          </Flex>
          <Flex direction={"column"} p={4}>
            <Flex whiteSpace={"nowrap"}>
              <chakra.span
                overflow={"hidden"}
                textOverflow={"ellipsis"}
                maxW={"100%"}
                display={"block"}
                fontWeight={"bold"}
                fontSize={18}
              >
                <SkeletonText w="50px" noOfLines={1} />
              </chakra.span>
            </Flex>
            <Flex fontSize={13} color={"theme.green.500"}>
              <SkeletonText w="50px" noOfLines={1} />
            </Flex>
            <Flex opacity={0.6} fontSize={13} mt={1}>
              <SkeletonText w="100%" noOfLines={2} />
            </Flex>
          </Flex>
        </Flex>
      </CardBody>
      <LinkOverlay href="/"></LinkOverlay>
    </Card>
  );
};
