import {
  Card,
  CardBody,
  chakra,
  Flex,
  Icon,
  LinkBox,
  LinkOverlay,
} from "@chakra-ui/react";
import type { DeveloperIDL } from "@core/canisters";
import { getVisibility, trim } from "@core/utils";
import { IoMdPricetags } from "react-icons/io";
import { Link } from "@tanstack/react-router";
import { ToolBg } from "../ToolBg";
import { useGetImageById } from "../../hooks";
type ToolsProps = DeveloperIDL.DeveloperToolWithCreator & {
  isMyTool?: boolean;
};
export const ToolCard: React.FC<ToolsProps> = ({
  name,
  description,
  coverImage,
  category,
  creator,
  id,
  isMyTool = !1,
  status,
}) => {
  const { asset } = useGetImageById(coverImage[0] as string);
  return (
    <Card
      as={LinkBox}
      data-group
      transition={"all ease .2s"}
      _hover={{
        opacity: 0.8,
      }}
    >
      <CardBody px={0} py={0}>
        <Flex direction={"column"}>
          <Flex
            position={"relative"}
            bg="theme.primary"
            borderTopRightRadius={7}
            borderTopLeftRadius={7}
          >
            <ToolBg
              src={asset?.asset ? asset.asset : ""}
              borderTopRightRadius={7}
              borderTopLeftRadius={7}
              alt={name}
            />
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
              <Icon as={IoMdPricetags} mr={1} />
              {category}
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
                {name}
              </chakra.span>
            </Flex>
            {!isMyTool && (
              <Flex fontSize={13} color={"theme.green.500"}>
                @{creator}
              </Flex>
            )}

            {isMyTool && (
              <Flex
                fontSize={13}
                color={
                  getVisibility(status)?.toLowerCase() === "approved"
                    ? "theme.green.500"
                    : "red.500"
                }
              >
                {getVisibility(status)}
              </Flex>
            )}
            <Flex opacity={0.6} fontSize={13} mt={1}>
              {trim(description, 70)}
            </Flex>
          </Flex>
        </Flex>
      </CardBody>
      <LinkOverlay as={Link} to={`/tool/${id}`}></LinkOverlay>
    </Card>
  );
};
