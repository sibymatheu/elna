import type { IconType } from "react-icons/lib";

export type Menu = {
  name: string;
} & Partial<{
  icon: IconType;
  disabled: boolean;
  onClick: () => void;
  link: string;
  badge: string;
  tooltip: string;
  isExternal: boolean;
  isAdmin: boolean;
}>;
