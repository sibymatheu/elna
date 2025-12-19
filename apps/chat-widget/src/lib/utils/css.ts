import type { CSSProperties } from "react";

export const applyCss = (element: HTMLElement, css: CSSProperties) => {
  if (element) {
    for (const property in css) {
      const value = css[property as keyof CSSProperties];
      if (value !== undefined && property in element.style) {
        (element.style as any)[property] = value;
      }
    }
  }
};
