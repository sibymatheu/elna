import { toast } from "react-toastify";
import type { ToastOptionsConfig } from "@core/types";
import { Toast } from "../components/Toast";

export const useToast = () => {
  const showToast = (config: ToastOptionsConfig) => {
    toast(<Toast {...config} />);
  };
  return {
    showToast,
  };
};
