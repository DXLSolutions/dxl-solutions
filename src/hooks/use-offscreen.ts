import { useEffect } from "react";

/*
 * Marks every matching element with `data-offscreen` while it is well outside the screen, so CSS can
 * pause its looping animations. The margin wakes a section up shortly before it scrolls into view.
 *
 * `page` is the current path: a new page can swap its sections while the layout stays mounted, so the
 * elements are collected again whenever it changes.
 */
export const useOffscreen = (selector: string, page: string): void => {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(selector);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) =>
          entry.target.toggleAttribute("data-offscreen", !entry.isIntersecting),
        );
      },
      { rootMargin: "200px" },
    );

    elements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      elements.forEach((element) => element.removeAttribute("data-offscreen"));
    };
  }, [selector, page]);
};
