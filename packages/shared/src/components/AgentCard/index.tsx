import {
  Flex,
  Card,
  CardBody,
  LinkBox,
  LinkOverlay,
  Icon,
  chakra,
  useDisclosure,
} from "@chakra-ui/react";
import { LuMessageSquare } from "react-icons/lu";
import { Link as TanstackLink } from "@tanstack/react-router";
import { MdArrowOutward } from "react-icons/md";
import { shortenPrincipalId, trim } from "@core/utils";
import { ElnaAvatar } from "@core/shared";
import { type FormattedWizard } from "@core/types";
import { BsFillBrightnessLowFill } from "react-icons/bs";
import { OwnerActions } from "./OwnerControls";
import { useEffect, useRef } from "react";
import { MdVisibility } from "react-icons/md";

type AgentCardProps = FormattedWizard & {
  isOwner?: boolean;
  enableSettings?: boolean;
};

export const AgentCard: React.FC<AgentCardProps> = ({
  name,
  creatorName,
  userId,
  id,
  description,
  avatar,
  messagesReplied,
  isOwner = !1,
  enableSettings = !1,
  isPublished,
  isTokenized,
}) => {
  const wrapper = useRef<HTMLDivElement>(null);
  const { isOpen, onOpen } = useDisclosure();
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && wrapper.current && !isOpen) {
          onOpen();
        }
      },
      { threshold: 0.1 }
    );

    const node = wrapper.current;
    if (node) {
      observer.observe(node);
    }

    return () => {
      if (node) {
        observer.unobserve(node);
      }
      observer.disconnect();
    };
  }, [isOpen, onOpen]);

  const IS_PROFILE_CARD = isOwner && enableSettings;
  return (
    <Card
      ref={wrapper}
      w="100%"
      as={LinkBox}
      data-group
      p={0}
      _hover={
        !IS_PROFILE_CARD
          ? {
              bg: "theme.yellow",
              borderColor: "theme.yellow !important",
              boxShadow: `yellowShadow`,
            }
          : { bg: "theme.secondary" }
      }
      transition={"all ease .2s"}
    >
      {isTokenized && (
        <Flex
          position={"absolute"}
          left={2}
          top={2}
          justifyContent={"center"}
          alignItems={"center"}
          color={"theme.green.500"}
          zIndex={1}
          overflow={"hidden"}
          _groupHover={{
            color: "#fff",
          }}
        >
          <Icon fontSize={18} as={BsFillBrightnessLowFill} />
        </Flex>
      )}
      {IS_PROFILE_CARD && (
        <OwnerActions
          isTokenized={isTokenized}
          id={id}
          isPublished={isPublished}
        />
      )}

      <CardBody p={"0 !important"} m={0} position={"relative"}>
        {(!isOwner || (isOwner && !enableSettings)) && (
          <Flex
            position={"absolute"}
            top={0}
            py={2}
            px={2}
            justifyContent={"flex-end"}
            left={0}
            right={0}
            opacity={0}
            transition={"all ease .2s"}
            _groupHover={{
              opacity: 1,
            }}
          >
            <Icon as={MdArrowOutward} />
          </Flex>
        )}
        <Flex direction={"column"}>
          <Flex direction={"column"} mt={3}>
            <Flex justifyContent={"center"} alignItems={"center"} mt={3}>
              <ElnaAvatar
                assetId={avatar}
                boxSize={"60px"}
                _groupHover={{ opacity: 0.8 }}
                borderRadius={"50%"}
                shouldFetch={isOpen}
              ></ElnaAvatar>
            </Flex>

            <Flex justifyContent={"center"} mt={3}>
              <chakra.span
                overflow={"hidden"}
                whiteSpace={"nowrap"}
                maxWidth={"80%"}
                textOverflow={"ellipsis"}
                fontWeight={"600"}
              >
                {name}
              </chakra.span>
            </Flex>
            <Flex opacity={0.5} justifyContent={"center"}>
              <chakra.span
                overflow={"hidden"}
                whiteSpace={"nowrap"}
                maxWidth={"80%"}
                textOverflow={"ellipsis"}
                fontSize={13}
              >
                {description}
              </chakra.span>
            </Flex>
          </Flex>
          <Flex direction={"column"} mt={3}>
            <Flex
              direction={"row"}
              gap={2}
              justifyContent={"space-between"}
              transition={"all ease .2s"}
              p={2}
              fontSize={12}
            >
              <Flex alignItems={"center"} opacity={0.5}>
                <Icon as={LuMessageSquare} mr={1} />
                {messagesReplied ?? 0}
              </Flex>
              {IS_PROFILE_CARD && (
                <Flex justifyContent={"center"} alignItems={"center"}>
                  <Icon
                    as={MdVisibility}
                    opacity={0.5}
                    _groupHover={{ display: "none" }}
                    display={isPublished ? "" : "none"}
                  />
                  <chakra.span
                    fontSize={10}
                    bg={isPublished ? "theme.green.500" : "red.500"}
                    color={"#fff"}
                    p="2px"
                    px="5px"
                    borderRadius={"4px"}
                    display={isPublished ? "none" : "flex"}
                    _groupHover={{
                      display: "block",
                    }}
                  >
                    {isPublished ? "Published" : "Unpublished"}
                  </chakra.span>
                </Flex>
              )}

              {!IS_PROFILE_CARD || (!isOwner && IS_PROFILE_CARD) ? (
                <Flex opacity={0.5}>
                  {creatorName
                    ? trim(creatorName, 8)
                    : shortenPrincipalId(userId)}
                </Flex>
              ) : null}
            </Flex>
          </Flex>
        </Flex>
      </CardBody>
      <LinkOverlay as={TanstackLink} to={`/chat/${id}`} />
    </Card>
  );
};
