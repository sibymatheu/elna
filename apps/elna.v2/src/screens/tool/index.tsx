import { Box, Button, Flex, Icon, Link } from "@chakra-ui/react";
import {
  AuthGuard,
  CoveredLoader,
  ToolBg,
  useGetImageById,
  useGetToolById,
} from "@core/shared";
import { isValidString, toAbsUrl } from "@core/utils";
import { useParams } from "@tanstack/react-router";

import { FaGithub } from "react-icons/fa";
import { IoMdPricetags } from "react-icons/io";
import { PiPresentationChartFill } from "react-icons/pi";
import { TbExternalLink } from "react-icons/tb";
export const Tool: React.FC = () => {
  const { id } = useParams({ from: "/tool/$id" });
  const { data, isLoading } = useGetToolById(id);
  const { asset } = useGetImageById(
    data?.coverImage ? data?.coverImage[0] : undefined
  );
  const { asset: iconAsset } = useGetImageById(data?.icon[0] ?? undefined);
  return (
    <AuthGuard>
      <Box w="100%">
        {isLoading && <CoveredLoader />}
        {!isLoading && (
          <Flex direction={"column"} p={5} pt={2} maxW={600} mx={"auto"}>
            <Flex
              direction={"row"}
              gap={4}
              borderBottom={"solid 1px"}
              borderBottomColor={"theme.dark.100"}
              pb={3}
            >
              <Flex>
                <ToolBg
                  borderRadius={8}
                  boxSize={"50px"}
                  src={iconAsset?.asset ?? ""}
                  objectFit={"cover"}
                />
              </Flex>
              <Flex direction={"column"}>
                <Flex fontWeight={"bold"} fontSize={18}>
                  {data?.name}
                </Flex>
                <Flex color={"theme.green.500"}>@{data?.creator}</Flex>
              </Flex>
            </Flex>
            <Flex opacity={0.6} py={3} alignItems={"center"}>
              <Icon as={IoMdPricetags} mr={1} /> {data?.category}
            </Flex>
            <Flex>
              <ToolBg
                src={asset ? asset.asset : ""}
                borderRadius={15}
                height={350}
                w="100%"
              />
            </Flex>
            <Flex gap={5} py={15} justifyContent={"flex-start"} mt={1}>
              {data?.presentationUrl &&
                data?.presentationUrl.length > 0 &&
                data.presentationUrl[0] &&
                isValidString(data.presentationUrl[0]) && (
                  <Button
                    leftIcon={<PiPresentationChartFill />}
                    as={Link}
                    href={toAbsUrl(data?.presentationUrl[0])}
                    target="_blank"
                    variant={"light"}
                    size={"md"}
                  >
                    Presentation Link
                  </Button>
                )}
              {data?.projectUrl && isValidString(data?.projectUrl) && (
                <Button
                  leftIcon={<FaGithub />}
                  href={toAbsUrl(data?.projectUrl)}
                  as={Link}
                  target="_blank"
                  variant={"light"}
                  size={"md"}
                >
                  Github Link
                </Button>
              )}
              {data?.demoUrl}
              {data?.demoUrl &&
                data.demoUrl.length > 0 &&
                isValidString(data.demoUrl[0]) && (
                  <Button
                    rightIcon={<TbExternalLink />}
                    href={toAbsUrl(data?.demoUrl[0])}
                    as={Link}
                    target="_blank"
                    variant={"light"}
                    size={"md"}
                  >
                    Try Now
                  </Button>
                )}
            </Flex>
            <Flex direction={"column"}>
              <Flex fontSize={20}>Description</Flex>
              <Flex opacity={0.6}>{data?.description}</Flex>
            </Flex>
          </Flex>
        )}
      </Box>
    </AuthGuard>
  );
};
