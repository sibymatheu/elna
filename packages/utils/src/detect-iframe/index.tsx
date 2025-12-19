export const isLoadedOverIframe = (): boolean => {
  try {
    return window.self !== window.top;
  } catch (e) {
    return !0;
  }
};
