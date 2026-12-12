"use client";

import {
  useEffect,
  useState,
  useSyncExternalStore,
  type RefObject,
} from "react";
import { atom, useAtom } from "jotai";

/**
 * From this width the page keeps a comfortable content column with the
 * sidebar open (Tailwind's `2xl`); below it the sidebar starts collapsed.
 */
const ROOMY_QUERY = "(min-width: 1536px)";

function subscribeRoomy(onChange: () => void): () => void {
  const mql = window.matchMedia(ROOMY_QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

/** Whether the screen has room for an open sidebar beside the content. */
function useRoomy(): boolean {
  return useSyncExternalStore(
    subscribeRoomy,
    () => window.matchMedia(ROOMY_QUERY).matches,
    // Most desktop screens that show a sidebar at all are roomy.
    () => true,
  );
}

/**
 * A click's override, tagged with the screen class it was made on. Shared
 * across sidebars and layouts for the session, never saved.
 */
const choiceAtom = atom<{ roomy: boolean; collapsed: boolean } | null>(null);

/**
 * Collapse state for the docs and tools sidebars. The screen width picks
 * the default; a click overrides it until the window crosses the
 * breakpoint, which hands control back to the width.
 *
 * The third value turns true a frame after mount: until then, animate with
 * no duration so the sidebar settles into its default without a spring.
 * The fourth is true on narrow screens, where the open sidebar floats over
 * the content instead of pushing it aside.
 */
export function useSidebarCollapse(): [
  boolean,
  (collapsed: boolean) => void,
  boolean,
  boolean,
] {
  const roomy = useRoomy();
  const [choice, setChoice] = useAtom(choiceAtom);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setSettled(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const isCollapsed =
    choice && choice.roomy === roomy ? choice.collapsed : !roomy;
  const setCollapsed = (collapsed: boolean): void =>
    setChoice({ roomy, collapsed });

  return [isCollapsed, setCollapsed, settled, !roomy];
}

/**
 * Closes a floating sidebar on Escape, on a press outside it, or when the
 * page changes. Does nothing while `active` is false.
 */
export function useDismissOverlay(
  ref: RefObject<HTMLElement | null>,
  active: boolean,
  close: () => void,
  pathname: string | null,
): void {
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === "Escape") close();
    };
    const onPointer = (e: PointerEvent): void => {
      if (ref.current && !ref.current.contains(e.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [ref, active, close]);

  // A link inside the overlay was followed: close it on the new page.
  useEffect(() => {
    if (active) close();
    // Only on navigation, not when the overlay opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);
}
