export const watchUntill = (
  checkFn: () => boolean,
  callback: (retryIndex: number) => void,
  options: {
    interval: number;
    retries: number;
    onFail?: (attempt: number) => void;
  }
) => {
  const { interval = 500, retries = 10 } = options;

  let attempts = 0;

  const timer = setInterval(() => {
    if (checkFn()) {
      clearInterval(timer);
      callback(attempts);
    } else if (++attempts >= retries) {
      clearInterval(timer);
      if (options.onFail && typeof options.onFail === 'function') {
        options.onFail(attempts);
      }
    }
  }, interval);
};
