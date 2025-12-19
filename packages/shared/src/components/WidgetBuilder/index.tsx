import {
  Button,
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  Flex,
  Icon,
  Input,
  Radio,
  RadioGroup,
  Stack,
  Textarea,
  useClipboard,
  type DrawerProps,
} from "@chakra-ui/react";
import { WidgetType } from "./Type";

import { useParams } from "@tanstack/react-router";
import { useMemo, useState, type ChangeEvent } from "react";
import type { ConfigType, WidgetTypes } from "@core/types";
import { FaCode } from "react-icons/fa6";
import { AiFillCopy } from "react-icons/ai";
export const WidgetBuilder: React.FC<Omit<DrawerProps, "children">> = ({
  isOpen,
  onClose,
}) => {
  const { id } = useParams({ from: "/chat/$id" });

  const [widgetConfig, setConfig] = useState<ConfigType>({
    autoOpen: false,
    width: "100%",
    height: "60vh",
    mode: "Widget",
  });

  const onWidgetTypeChange = (value: WidgetTypes) => {
    setConfig((prev) => ({
      ...prev,
      mode: value,
    }));
  };

  const onChangeHandler = (value: string) => {
    setConfig((prev) => ({
      ...prev,
      autoOpen: !!parseFloat(value),
    }));
  };

  const setHeightWidth = (e: ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    const name = e.target.getAttribute("name");
    if (name) {
      setConfig((prev) => ({
        ...prev,
        [name]: val,
      }));
    }
  };

  const snippet = useMemo(() => {
    if (widgetConfig.mode === "Widget") {
      return `<script src="https://elna-v2-chat-widget.vercel.app/snippet.js"></script>
  <script>
     window.elna.init({ 
     agent: "${id}",
     autoOpen: ${widgetConfig.autoOpen ? "true" : "false"} 
     });
  </script>`;
    } else {
      return `<iframe src="https://elna-v2-chat-widget.vercel.app/?agent=${id}" sandbox="allow-scripts allow-same-origin" style="  height: ${widgetConfig.height ?? "60vh"}; width: ${widgetConfig.width ?? "100%"}; border: none;      border-radius: 10px;    "></iframe>`;
    }
  }, [
    id,
    widgetConfig.autoOpen,
    widgetConfig.height,
    widgetConfig.mode,
    widgetConfig.width,
  ]);

  const { onCopy, hasCopied } = useClipboard(snippet);
  return (
    <Drawer placement={"right"} onClose={onClose} isOpen={isOpen}>
      <DrawerOverlay />
      <DrawerContent maxW="400px" w="100%">
        <DrawerHeader
          borderBottomWidth="1px"
          alignItems={"center"}
          display={"flex"}
        >
          <Icon as={FaCode} mr={2} />
          Embedded widget
        </DrawerHeader>
        <DrawerBody fontSize={13} color={"#8b8b8b"} py={5}>
          <Flex direction={"column"}>
            <WidgetType
              onChange={onWidgetTypeChange}
              value={widgetConfig.mode}
            />
          </Flex>

          {widgetConfig.mode === "Widget" && (
            <Flex direction={"column"} mt={4}>
              <Flex textStyle={"label"}>Auto Open</Flex>
              <RadioGroup
                mt={2}
                onChange={onChangeHandler}
                value={widgetConfig.autoOpen ? "1" : "0"}
              >
                <Stack direction="row" gap={5}>
                  <Radio colorScheme="green" value="0">
                    Off
                  </Radio>
                  <Radio colorScheme="green" value="1">
                    On
                  </Radio>
                </Stack>
              </RadioGroup>
            </Flex>
          )}
          {widgetConfig.mode === "Embedded" && (
            <Flex mt={4} direction={"row"} gap={4}>
              <Flex direction={"column"}>
                <Flex textStyle={"label"}>Width</Flex>
                <Flex mt={2}>
                  <Input
                    onChange={setHeightWidth}
                    placeholder="W"
                    value={widgetConfig.width}
                    name="width"
                  />
                </Flex>
              </Flex>

              <Flex direction={"column"}>
                <Flex textStyle={"label"}>Height</Flex>
                <Flex mt={2}>
                  <Input
                    onChange={setHeightWidth}
                    name="height"
                    placeholder="H"
                    value={widgetConfig.height}
                  />
                </Flex>
              </Flex>
            </Flex>
          )}

          <Flex direction={"column"} mt={4}>
            <Flex textStyle={"label"}>Code</Flex>
            <Flex mt={1}>
              <Textarea
                resize={"none"}
                fontSize={12}
                minH={200}
                value={snippet}
              ></Textarea>
            </Flex>
            <Flex mt={5}>
              <Button w="full" onClick={onCopy}>
                {hasCopied ? <AiFillCopy /> : "Copy to clipboard"}
              </Button>
            </Flex>
          </Flex>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};
