import { BiSolidFileTxt } from "react-icons/bi";
import { BsFillFilePdfFill } from "react-icons/bs";
import { SiGoogledocs } from "react-icons/si";
import { AiOutlineFileUnknown } from "react-icons/ai";

export const ALLOWED_EXTENSIONS = ["pdf", "txt", "docx"];
export const MAXIMUM_ALLOWED_UPLOAD_SIZE = 10 * 1024 * 1024;
export const ACCEPTED_MIME_TYPES = [
  `application/pdf`,
  `text/plain`,
  `application/msword`,
  `application/vnd.openxmlformats-officedocument.wordprocessingml.document`,
];

export const MAX_FILE_SIZE = 10 * 1024 * 1024;

export const FILE_PREVIEW = {
  pdf: {
    color: "red.500",
    icon: BsFillFilePdfFill,
  },
  txt: {
    color: "theme.green.500",
    icon: BiSolidFileTxt,
  },
  docx: {
    color: "",
    icon: SiGoogledocs,
  },
  unknown: {
    color: "",
    icon: AiOutlineFileUnknown,
  },
};

export type Extensions = keyof typeof FILE_PREVIEW;
