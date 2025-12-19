import { isString } from "lodash";

export const toAbsUrl = (url: string | undefined) => {
  if (!url || !url.length) return "";

  // Trim and check if it already starts with http or https
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  return `https://${trimmed}`;
};

export const isValidString = (str: any) => {
  return isString(str) && str.length > 0;
};
