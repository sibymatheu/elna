/**
 * Safely retrieves a nested value from an object using a dot/bracket path string.
 * @param obj The object to query.
 * @param path The path to the property (e.g., "xHandle.0.message" or "xHandle[0].message").
 * @param defaultValue Value to return if the path is not found.
 */
export function getValueByPath<T = any>(
  obj: unknown,
  path: string,
  defaultValue?: T
): T | undefined {
  if (typeof path !== "string" || !path) return defaultValue;

  const keys = path
    .replace(/\[(\w+)\]/g, ".$1") // convert brackets to dots: [0] -> .0
    .split(".")
    .filter(Boolean);

  let result: any = obj;

  for (const key of keys) {
    if (result && typeof result === "object" && key in result) {
      result = result[key];
    } else {
      return defaultValue;
    }
  }

  return result.message as T;
}
