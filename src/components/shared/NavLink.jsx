"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NavLink = ({ href, children, className = "", onClick }) => {
  const pathname = usePathname();
  const isActive =
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`transition-colors font-medium pb-1 ${
        isActive
          ? "border-b-2 border-b-red-500 text-red-500 font-semibold"
          : "text-base-content/80 hover:text-red-500"
      } ${className}`}
    >
      {children}
    </Link>
  );
};

export default NavLink;
