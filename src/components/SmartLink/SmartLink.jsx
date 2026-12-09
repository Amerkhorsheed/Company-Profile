import Link from "next/link";

const isInternal = (href) => href.startsWith("/") && !href.startsWith("//");

/** Uses client-side navigation for internal routes and a plain anchor for everything else. */
export default function SmartLink({ href, children, ...props }) {
  if (isInternal(href)) {
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    );
  }
  const external = href.startsWith("http");
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...props}>
      {children}
    </a>
  );
}
