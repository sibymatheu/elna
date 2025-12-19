export const shortenPrincipalId = (
  principalId?: string,
  firstLength = 5,
  lastLength = 3
) => {
  if (principalId) {
    if (principalId.length <= firstLength + lastLength) {
      return principalId;
    }
    const firstPart = principalId.slice(0, firstLength);
    const secondPart = principalId.slice(
      principalId.length - lastLength,
      principalId.length
    );
    return `${firstPart}...${secondPart}`;
  } else return "";
};

export const trim = (
  str: string,
  maxLength: number = 10,
  ellipsis: string = "..."
) => {
  if (!str || !str.length || str.length <= maxLength) {
    return str;
  }
  return `${str.substring(0, maxLength)}${ellipsis}`;
};
