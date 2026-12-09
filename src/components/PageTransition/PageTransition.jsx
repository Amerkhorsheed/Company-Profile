import { ViewTransition } from "react";

/** Fades and lifts page content in on client-side navigation. */
export default function PageTransition({ children }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  );
}
