"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NavLink = ({ href, children }) => {
  const pathname = usePathname();
  //   console.log(pathname, href);

  const isActive = href === pathname;

  return (
    <Link
      href={href}
      className={`${isActive ? "border-b-2 border-b-red-500 text-red-500" : ""}`}
    >
      {children}
    </Link>
  );
};

export default NavLink;
