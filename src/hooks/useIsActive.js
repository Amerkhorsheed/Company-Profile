"use client";

import { usePathname } from "next/navigation";

/** True when the current route is `href` or one of its children. */
export default function useIsActive(href) {
  const pathname = usePathname();
  return pathname === href || pathname.startsWith(`${href}/`);
}
