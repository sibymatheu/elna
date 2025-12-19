import {
  Flex,
  Icon,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
} from "@chakra-ui/react";
import { IoIosArrowDown } from "react-icons/io";
import { MdDelete, MdEdit, MdVisibility } from "react-icons/md";
import { useProfileActions } from "../../hooks/useProfileActions";
import { Link } from "@tanstack/react-router";

export const OwnerActions: React.FC<{
  id: string;
  isPublished: boolean;
  isTokenized: boolean;
}> = ({ id, isPublished, isTokenized }) => {
  const { onChangeStatus, onClickDelete } = useProfileActions(id);
  return (
    <Menu placement="bottom-end" computePositionOnMount>
      <MenuButton
        width={10}
        as={Flex}
        zIndex={1}
        position={"absolute"}
        right={2}
        top={2}
        boxSize={"30px"}
        bg="theme.secondary"
        justifyContent={"center"}
        alignItems={"center"}
        display={"flex"}
        textAlign={"center"}
        fontSize={"16px"}
        cursor={"pointer"}
        borderRadius={3}
        _groupHover={{
          opacity: 1,
        }}
      >
        <Icon opacity={0.6} as={IoIosArrowDown} display={"flex"} w="100%" />
      </MenuButton>
      <MenuList maxW={50}>
        <MenuItem as={Link} to={`/agent/${id}`}>
          <Icon mr={2} as={MdEdit} />
          Edit
        </MenuItem>

        <MenuItem onClick={() => onChangeStatus(!isPublished)}>
          <Icon mr={2} as={MdVisibility} />
          {isPublished ? "Unpublish" : "Publish"}
        </MenuItem>
        <MenuItem
          isDisabled={isTokenized}
          color={"red.500"}
          onClick={onClickDelete}
        >
          <Icon mr={2} as={MdDelete} />
          Delete
        </MenuItem>
      </MenuList>
    </Menu>
  );
};
