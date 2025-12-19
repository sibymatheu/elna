import { ElnaChatWidget } from "@widget/chat";
import { isLoadedOverIframe } from "@core/utils";
import { Flex } from "@chakra-ui/react";
import { Logo } from "@core/shared";
import { PostActionTypes, type IframeConfig } from "@core/types";

const getSearchParam = (url: string, param: string) => {
  const urlParams = new URLSearchParams(new URL(url).search);
  return urlParams.get(param);
};
export const WidgetLauncher = () => {
  if (!isLoadedOverIframe() && import.meta.env.MODE !== "development") {
    return (
      <Flex justifyContent={"center"} alignItems={"center"} w="100%">
        <Logo type="full" maxWidth={300} />
      </Flex>
    );
  }

  const onReady = (data: IframeConfig) => {
    if (data && window.parent) {
      window.parent.postMessage(
        {
          type: PostActionTypes.ready,
          data: data,
        },
        getSearchParam(window.location.href, "origin") ?? ""
      );
    }
  };
  return (
    <Flex px={2}>
      <ElnaChatWidget
        agentId={getSearchParam(window.location.href, "agent") ?? ""}
        pickColor={false}
        isEmbedded={true}
        onReady={onReady}
      />
    </Flex>
  );
};
