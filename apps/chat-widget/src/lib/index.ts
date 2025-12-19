/* eslint-disable @typescript-eslint/no-explicit-any */
import { widget } from "./widget";

(function () {
  const VERSION = "0.0.0";
  (window as any).elna = {
    version: VERSION,
    ...widget(),
  };
  if (import.meta.env.MODE === "development") {
    (window as any).elna.init({
      agent: "2f174f78-0f3c-466c-91f4-adb8a0335335",
      autoOpen: true,
    });
  }
})();
