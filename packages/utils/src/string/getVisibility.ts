export const getVisibility = (visibility: any) => {
  const key = Object.keys(visibility ?? {});
  if (!key || !key.length) {
    return "";
  }
  const value = key[0].replace("Visibility", "").trim();
  if (value) {
    return `${value[0].toUpperCase()}${value.slice(1)}`;
  }
};
