import { useClipboard } from "@chakra-ui/react";
import { useToast } from "./useToast";
import { ToastTypes } from "@core/types";

export const usePrincipalId = (address: string) => {
  const { showToast } = useToast();
  const { onCopy: c, hasCopied } = useClipboard(address);
  const onCopy = () => {
    if (!hasCopied) {
      showToast({
        title: "Copied",
        message: "Address copied",
        type: ToastTypes.info,
      });
      c();
    }
  };
  return {
    onCopy,
    hasCopied,
  };
};
