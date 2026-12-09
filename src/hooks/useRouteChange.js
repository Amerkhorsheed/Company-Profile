"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** Runs `callback` after each client-side route change (not on first render). */
export default function useRouteChange(callback) {
  const pathname = usePathname();
  const previous = useRef(pathname);

  useEffect(() => {
    if (previous.current !== pathname) {
      previous.current = pathname;
      callback();
    }
  }, [pathname, callback]);
}
