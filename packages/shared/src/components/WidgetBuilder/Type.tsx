import { Flex } from "@chakra-ui/react";
import type { WidgetTypes } from "@core/types";
import { isFunction } from "lodash";
const TYPES: WidgetTypes[] = ["Widget", "Embedded"];

const Embedded: React.FC<{ selected: boolean }> = ({ selected }) => {
  return (
    <Flex
      direction={"row"}
      gap={1}
      alignItems={"center"}
      justifyContent={"center"}
      w="100%"
    >
      <Flex
        boxSize={"55px"}
        bg={selected ? "theme.green.500" : "#fff"}
        borderRadius={2}
        opacity={selected ? 1 : 0.1}
        transition={"all ease .2s"}
      ></Flex>
    </Flex>
  );
};
const Widget: React.FC<{ selected: boolean }> = ({ selected }) => {
  return (
    <Flex w="100%" h="100%" position={"relative"}>
      <Flex
        w="50px"
        h="55px"
        bg={selected ? "theme.green.500" : "#fff"}
        right={"15px"}
        bottom={"29px"}
        position={"absolute"}
        borderRadius={"2px"}
        opacity={selected ? 1 : 0.1}
        transition={"all ease .2s"}
        _after={{
          display: "flex",
          boxSize: "8px",
          content: "''",
          bg: selected ? "theme.green.500" : "#fff",
          borderRadius: "50%",
          position: "absolute",
          bottom: "-10px",
          right: 0,
        }}
      ></Flex>
    </Flex>
  );
};
export const WidgetType: React.FC<{
  onChange?: (value: WidgetTypes) => void;
  value: string;
}> = ({ onChange, value }) => {
  return (
    <Flex direction={"column"}>
      <Flex textStyle={"label"}>
        Choose how you want your chat widget to display
      </Flex>
      <Flex direction={"row"} gap={5} my={2}>
        {TYPES.map((item) => {
          return (
            <Flex
              flex={"auto"}
              direction={"column"}
              key={item}
              cursor={"pointer"}
              onClick={() => {
                if (isFunction(onChange)) {
                  onChange(item);
                }
              }}
              transition={"all ease .2s"}
              _hover={{
                opacity: 0.8,
              }}
            >
              <Flex
                bg="theme.dark.100"
                h={"110px"}
                w="100%"
                borderRadius={5}
                transition={"all ease .2s"}
              >
                {item === "Widget" && <Widget selected={value === "Widget"} />}
                {item === "Embedded" && (
                  <Embedded selected={value === "Embedded"} />
                )}
              </Flex>
              <Flex mt={2}>{item}</Flex>
            </Flex>
          );
        })}
      </Flex>
    </Flex>
  );
};
