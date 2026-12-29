/*
 * Wraps a scroll handler so it runs once, right after the browser has drawn the current frame. The page is
 * settled then, so reading a position is free. Read during the frame, the same position makes the browser
 * work out the styles of everything that moves twice.
 *
 * What it updates shows one frame later, so use it for labels and springs, not for parallax.
 */
export const afterFrame = (
  read: () => void,
): { run: () => void; cancel: () => void } => {
  let timer = 0;

  return {
    run: () => {
      if (timer) return;

      timer = window.setTimeout(() => {
        timer = 0;
        read();
      });
    },
    cancel: () => {
      window.clearTimeout(timer);
      timer = 0;
    },
  };
};
