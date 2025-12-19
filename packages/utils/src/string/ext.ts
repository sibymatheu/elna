export const getFileExtension = (name: string) => {
  return name.slice(name.lastIndexOf(".") + 1, name.length);
};
