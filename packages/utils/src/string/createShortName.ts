export const createShortName = (input: string, length = 2): string => {
  if (!input) return "";

  const words = input

    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_\-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ");

  return words
    .slice(0, length)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
};
