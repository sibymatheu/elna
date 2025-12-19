import { Button, Flex, Icon, Link } from "@chakra-ui/react";
import { ElnaAvatar, useProfileActions, useWizard } from "@core/shared";
import { type WizardFormInputs } from "@core/types";
import { Link as TanstackLink } from "@tanstack/react-router";
import { useFormContext } from "react-hook-form";
import { RiExternalLinkLine } from "react-icons/ri";
import { useAgentConfig } from "../../hooks/useAgentConfig";
import { ProfileActions } from "../profile/Actions";
export const Preview: React.FC = () => {
  const { getValues, watch } = useFormContext<WizardFormInputs>();
  const { avatar, name } = getValues();
  watch(["avatar", "name"]);
  const { id } = useAgentConfig();
  const { data, isLoading } = useWizard(id);
  const { onChangeStatus } = useProfileActions(id);
  const onClickHandler = () => {
    onChangeStatus(!data?.isPublished);
  };
  return (
    <Flex
      gap={3}
      alignItems={"center"}
      borderBottom={"solid 1px"}
      borderBottomColor={"theme.dark.100"}
      pb={3}
    >
      <Flex>
        <ElnaAvatar assetId={avatar} boxSize={"30px"} />
      </Flex>
      <Flex fontWeight={"600"} fontSize={20}>
        {name}
      </Flex>
      <Flex flex={"auto"} justifyContent={"flex-end"} gap={2}>
        <Link
          justifyItems={"center"}
          alignItems={"center"}
          display={"inline-flex"}
          fontSize={14}
          as={TanstackLink}
          to={`/chat/${id}`}
          target="_blank"
        >
          Chat
          <Icon ml={1} as={RiExternalLinkLine} />
        </Link>

        <Button
          onClick={onClickHandler}
          bg={data?.isPublished ? "red.500 !important" : "theme.green.500"}
          size={"sm"}
          isDisabled={isLoading}
        >
          {data?.isPublished ? "Unpublish" : "Publish"}
        </Button>
      </Flex>
      <ProfileActions />
    </Flex>
  );
};
