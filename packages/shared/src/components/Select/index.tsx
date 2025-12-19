import {
  Button,
  Flex,
  Icon,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
} from "@chakra-ui/react";

import { BiSolidDownArrow } from "react-icons/bi";
import { HiCheck } from "react-icons/hi";
import type { Option } from "@core/types";
import type { ReactNode } from "@tanstack/react-router";
import isFunction from "lodash/isFunction";
import { useWalletState } from "../../hooks";

type SelectBoxProps = {
  options: Option[];
  onChange?: (value: Option, name: string) => void;
  leftIcon?: ReactNode;
  value: Option;
  name: string;
};
export const SelectBox: React.FC<SelectBoxProps> = ({
  options,
  onChange,
  value,
  name,
}) => {
  const { isConnected } = useWalletState();
  const isSelected = (option: Option) => {
    if (value && value.value === option.value) {
      return !0;
    }
    return !1;
  };
  const onChangeHandler = (option: Option) => {
    if (isFunction(onChange)) {
      onChange(option, name);
    }
  };
  return (
    <Menu variant={"select"}>
      <MenuButton as={Button} variant={"select"}>
        {value?.name}
        <Icon mx={2} fontSize={9} as={BiSolidDownArrow} />
      </MenuButton>

      <MenuList>
        {options.map((item, index) => {
          if (item.hideForGuestUsers && !isConnected) {
            return null;
          }

          const selected = isSelected(item);
          return (
            <MenuItem
              position={"relative"}
              pr="20px"
              data-selected={selected}
              onClick={() => onChangeHandler(item)}
              key={index}
            >
              {item.name}
              {item.icon && (
                <Icon color={"theme.green.500"} ml={1} as={item.icon} />
              )}
              {selected && (
                <Flex
                  position={"absolute"}
                  right={0}
                  top={0}
                  bottom={0}
                  justifyContent={"center"}
                  alignItems={"center"}
                  w="20px"
                >
                  <Icon as={HiCheck} />
                </Flex>
              )}
            </MenuItem>
          );
        })}
      </MenuList>
    </Menu>
  );
};
