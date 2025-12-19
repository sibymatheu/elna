import { VisibilityOptions } from "@core/types";
import { BsFillFilePdfFill } from "react-icons/bs";
import { BiSolidFileTxt } from "react-icons/bi";
import { SiGoogledocs } from "react-icons/si";
export const DEFAULT_VALUES_FORM = {
  avatar: "",
  biography: "",
  description: "",
  greeting: "",
  isPublished: !1,
  name: "",
  summary: [],
  visibility: VisibilityOptions.publicVisibility,
  isEditMode: false,
  modelDetails: [],
};

export const FILE_PREVIEW = {
  pdf: {
    color: "red.500",
    icon: BsFillFilePdfFill,
  },
  txt: {
    color: "theme.green.500",
    icon: BiSolidFileTxt,
  },
  doc: {
    color: "",
    icon: SiGoogledocs,
  },
};

export const MODELS = {
  Grok: [
    "grok-3",
    "grok-3-latest",
    "grok-3-mini",
    "grok-3-mini-latest",
    "grok-3-mini-fast",
    "grok-3-mini-fast-latest",
    "grok-2",
    "grok-2-latest",
  ],
  Openai: [
    "gpt-4.1",
    "gpt-4.1-mini",
    "gpt-4.1-nano",
    "gpt-4.5-preview",
    "gpt-4o-mini",
    "o1",
    "o1-pro",
    "o3",
    "gpt-4o",
    "o4-mini",
    "o3-mini",
    "o1-mini",
    "gpt-3.5-turbo",
    "gpt-4",
  ],
  Deepseek: ["deepseek-chat", "deepseek-reasoner"],
};
