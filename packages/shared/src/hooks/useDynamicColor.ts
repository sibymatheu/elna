import { useAtom } from "jotai";
import { color } from "../state/color";
export const useDynamicColor = () => {
  const [value, set] = useAtom(color);
  return {
    color: value.color,
    update: set,
  };
};
