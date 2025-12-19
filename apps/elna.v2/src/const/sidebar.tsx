import { type Menu } from "@core/types";
import { GoHomeFill } from "react-icons/go";
import { FaCircleInfo } from "react-icons/fa6";
import { IoDocumentText } from "react-icons/io5";
import { RiAdminFill, RiRobot2Fill } from "react-icons/ri";
import { FaStore } from "react-icons/fa";
import { MdDeveloperMode } from "react-icons/md";
import { FaCrown } from "react-icons/fa";
import { BiSupport } from "react-icons/bi";
import { noop } from "lodash";
export const NAV_MAIN: Array<Menu> = [
  {
    name: "Home",
    icon: GoHomeFill,
    link: "/",
  },
  {
    name: "My Space",
    icon: RiRobot2Fill,
    link: "/profile/me",
  },
  {
    name: "Agent Marketplace",
    icon: FaStore,
    link: "/marketplace",
  },
  {
    name: "Developer Studio",
    icon: MdDeveloperMode,
    link: "/tools",
  },
  {
    name: "Feedback",
    icon: FaCircleInfo,
    link: "https://discord.gg/QxUZTh2kQb",
    isExternal: true,
  },
  {
    name: "Docs",
    icon: IoDocumentText,
    link: "https://docs.elna.ai/elna-whitepaper",
    isExternal: true,
  },
  {
    name: "Admin",
    icon: RiAdminFill,
    link: "/admin",
    isAdmin: true,
  },
];

const COMING_SOON_LABEL = "Coming soon";

export const NAV_SUB: Array<Menu> = [
  {
    name: "Subscription",
    icon: FaCrown,
    badge: "Beta",
    tooltip: COMING_SOON_LABEL,
    onClick: noop,
  },
  {
    name: "Support",
    icon: BiSupport,
    tooltip: COMING_SOON_LABEL,
    onClick: noop,
  },
];
