export const isBase64 = (str: string): boolean => {
  if (typeof str !== "string") return false;

  const trimmedStr = str.trim();

  // Match base64 image pattern
  const match = trimmedStr.match(
    /^data:image\/(png|jpeg|jpg|gif|bmp|webp|svg\+xml);base64,([A-Za-z0-9+/]+={0,2})$/i
  );

  if (!match) return false;

  const base64Data = match[2];

  // Validate base64 length
  if (base64Data.length % 4 !== 0) return false;

  try {
    // Decode using browser or Node
    if (typeof atob === "function") {
      atob(base64Data);
    } else {
      Buffer.from(base64Data, "base64").toString("binary");
    }
    return true;
  } catch {
    return false;
  }
};
