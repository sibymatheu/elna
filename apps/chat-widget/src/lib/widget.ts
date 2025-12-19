import type { IframeConfig, PostActionTypes } from "@core/types";
import { applyCss } from "./utils/css";
import { wait } from "./utils/wait";
import { ENV } from "@core/env";
type Config = {
  autoOpen?: boolean;
  agent: string;
};

const WIDGET_URL = ENV.WIDGET_URL;

const DEFAULT_CONFIG: Config = {
  autoOpen: false,
  agent: "",
};

export function widget() {
  let config: Config = { ...DEFAULT_CONFIG };
  let button: HTMLDivElement | null = null;
  let iframe: HTMLIFrameElement | null = null;
  let isOpen = false;

  const commonStyle = {
    zIndex: 5000,
  };
  const getIframeUrl = () =>
    `${WIDGET_URL}?agent=${config.agent}&origin=${encodeURIComponent(window.location.origin)}`;

  const open = async () => {
    if (!iframe) return;
    iframe.style.opacity = "0";
    iframe.style.display = "block";
    await wait(500);
    iframe.style.opacity = "1";
    iframe.style.transform = "scale(1)";
    isOpen = true;
  };

  const close = async () => {
    if (!iframe) return;
    iframe.style.opacity = "0";
    await wait(500);
    iframe.style.display = "none";
    iframe.style.transform = "scale(.9)";
    isOpen = false;
  };

  const onClickHandler = (e: MouseEvent) => {
    e.preventDefault();
    if (isOpen) {
      close();
    } else {
      open();
    }
  };

  const clickAwayListenerHandler = (e: MouseEvent) => {
    if (!isOpen) return;

    const target = e.target as Node | null;

    if (target && target !== button && !button?.contains(target)) {
      close();
    }
  };

  const createButton = () => {
    button = document.createElement("div");
    button.addEventListener("click", onClickHandler);
    document.addEventListener("click", clickAwayListenerHandler);

    applyCss(button, {
      width: "50px",
      height: "50px",
      borderRadius: "50%",
      overflow: "hidden",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      right: "50px",
      bottom: "50px",
      position: "fixed",
      border: "solid 1px #999",
      display: "none",
      opacity: 0,
      transition: "all ease .2s",

      ...commonStyle,
    });

    document.body.appendChild(button);
  };

  const createIframe = () => {
    iframe = document.createElement("iframe");
    iframe.src = getIframeUrl();
    iframe.setAttribute(
      "sandbox",
      "allow-scripts allow-same-origin allow-forms"
    );
    applyCss(iframe, {
      position: "fixed",
      height: "70vh",
      width: "400px",
      border: "none",
      display: "none",
      transition: "all ease .2s",
      bottom: "50px",
      right: "110px",
      borderRadius: "10px",
      transform: "scale(.9)",
      transformOrigin: "right bottom",

      boxShadow: "0px 0px 5px 0px rgb(53 53 53 / 50%)",
      ...commonStyle,
    });
    document.body.appendChild(iframe);
  };

  const init = (customConfig: Config) => {
    config = { ...DEFAULT_CONFIG, ...customConfig };
    createButton();
    createIframe();
  };

  const destroy = () => {
    if (button) {
      button.removeEventListener("click", onClickHandler);
      button.remove();
      button = null;
    }
    if (iframe) {
      iframe.remove();
      iframe = null;
    }
    document.removeEventListener("click", clickAwayListenerHandler);
    isOpen = false;
  };

  const createIcon = async (data: IframeConfig) => {
    if (!button) return;
    const iconEl = document.createElement("img");
    iconEl.src = data.icon;
    iconEl.title = data.name;
    button.appendChild(iconEl);

    applyCss(iconEl, {
      width: "100%",
      height: "100%",
      objectFit: "contain",
    });
    button.style.display = "flex";
    await wait(200);
    button.style.opacity = "1";
    if (config.autoOpen) {
      open();
    }
  };
  const onChildMessage = (
    e: MessageEvent<{ type: PostActionTypes; data: IframeConfig }>
  ) => {
    if (e.origin !== new URL(WIDGET_URL).origin) {
      return;
    }
    const type = e.data.type;
    const data = e.data.data;
    if (type && data) {
      createIcon(data);
    }
  };

  window.addEventListener("message", onChildMessage);

  return {
    init,
    destroy,
  };
}
