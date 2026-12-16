"use client";

import logo from "@/assets/logo.png";
import userAvater from "@/assets/user.png";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FiLogIn, FiLogOut } from "react-icons/fi";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import NavLink from "./NavLink";

const Navbar = ({ categories = [] }) => {
  const { data: session, isPending } = authClient.useSession();
  const currentUser = session?.user ?? null;
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const safeCategories = Array.isArray(categories) ? categories : [];

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const handleLogout = async () => {
    setMenuOpen(false);
    await authClient.signOut();
  };

  const renderMobileAuthCard = () => {
    if (isPending) {
      return (
        <div className="flex items-center gap-3 py-1">
          <span
            className="loading loading-ring loading-md text-red-500"
            aria-label="Loading session"
          />
          <span className="text-sm text-base-content/70">Checking account...</span>
        </div>
      );
    }

    if (currentUser) {
      return (
        <div className="flex items-center justify-between gap-2.5 w-full">
          <div className="flex items-center gap-2.5 min-w-0">
            <Image
              src={currentUser?.image || userAvater.src || userAvater}
              alt={currentUser?.name || "User profile"}
              width={40}
              height={40}
              className="w-10 h-10 rounded-full object-cover border border-base-300 shrink-0"
            />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-base-content truncate">
                {currentUser?.name || "Reader"}
              </p>
              {currentUser?.email && (
                <p className="text-xs text-base-content/60 truncate">
                  {currentUser.email}
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="btn btn-sm bg-red-500 hover:bg-red-600 text-white border-none gap-1.5 shrink-0"
          >
            <FiLogOut className="text-sm" />
            <span>Logout</span>
          </button>
        </div>
      );
    }

    return (
      <div className="flex items-center justify-between gap-3 w-full">
        <div className="flex items-center gap-2.5 min-w-0">
          <Image
            src={userAvater}
            alt="Guest profile"
            width={40}
            height={40}
            className="w-10 h-10 rounded-full object-cover border border-base-300 shrink-0"
          />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-base-content truncate">
              Guest Reader
            </p>
            <p className="text-xs text-base-content/60">Not signed in</p>
          </div>
        </div>

        <Link
          href="/login"
          onClick={() => setMenuOpen(false)}
          className="btn btn-sm bg-red-500 hover:bg-red-600 text-white border-none gap-1.5 shrink-0"
        >
          <FiLogIn className="text-sm" />
          <span>Login</span>
        </Link>
      </div>
    );
  };

  const renderDesktopAuth = () => {
    if (isPending) {
      return (
        <span
          className="loading loading-ring loading-md text-red-500"
          aria-label="Loading session"
        />
      );
    }

    if (currentUser) {
      return (
        <div className="flex items-center gap-2.5">
          <span className="text-sm font-semibold text-base-content truncate max-w-36">
            {currentUser?.name || "Reader"}
          </span>
          <Image
            src={currentUser?.image || userAvater.src || userAvater}
            alt={currentUser?.name || "User profile"}
            width={38}
            height={38}
            className="w-9 h-9 rounded-full object-cover border border-base-300 shrink-0"
          />
          <button
            type="button"
            onClick={handleLogout}
            className="btn btn-sm bg-red-500 hover:bg-red-600 text-white border-none gap-1.5 shrink-0"
          >
            <FiLogOut className="text-sm" />
            <span>Logout</span>
          </button>
        </div>
      );
    }

    return (
      <Link href="/login">
        <button
          type="button"
          className="btn btn-sm bg-red-500 hover:bg-red-600 text-white border-none gap-1.5 px-5"
        >
          <FiLogIn className="text-sm" />
          <span>Login</span>
        </button>
      </Link>
    );
  };

  return (
    <header className="sticky top-0 z-30 bg-base-100/95 backdrop-blur-xs border-b border-base-200 mt-4">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mobile & Tablet Bar (< lg) */}
        <div className="flex lg:hidden items-center justify-between py-3">
          <Link href="/" className="flex items-center shrink-0">
            <Image
              src={logo}
              alt="Dhaka Evening News"
              width={160}
              height={42}
              className="h-8 sm:h-9 w-auto object-contain"
              priority
            />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            className="btn btn-ghost btn-square text-base-content"
          >
            {menuOpen ? (
              <HiX className="text-2xl" />
            ) : (
              <HiMenuAlt3 className="text-2xl" />
            )}
          </button>
        </div>

        {/* Desktop Bar (lg+) */}
        <div className="hidden lg:flex flex-col py-3 gap-2.5">
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-40" aria-hidden="true" />

            <nav aria-label="Primary navigation">
              <ul className="flex items-center gap-6 text-sm text-base-content/80">
                <li>
                  <NavLink href="/">Home</NavLink>
                </li>
                <li>
                  <NavLink href="/about">About</NavLink>
                </li>
                <li>
                  <NavLink href="/career">Career</NavLink>
                </li>
              </ul>
            </nav>

            <div className="flex items-center justify-end min-w-40">
              {renderDesktopAuth()}
            </div>
          </div>

          {/* Desktop Category Strip */}
          {safeCategories.length > 0 && (
            <nav
              aria-label="News categories"
              className="flex items-center gap-1.5 overflow-x-auto pt-2 border-t border-base-200 text-xs"
            >
              {safeCategories.map((category) => {
                const categoryHref = `/category/${category.category_id}`;
                const isCatActive = pathname === categoryHref;
                return (
                  <Link
                    key={category.category_id}
                    href={categoryHref}
                    className={`px-3 py-1.5 rounded-full whitespace-nowrap transition-colors ${
                      isCatActive
                        ? "bg-red-500 text-white font-semibold"
                        : "text-base-content/75 hover:bg-base-200 hover:text-base-content"
                    }`}
                  >
                    {category.category_name}
                  </Link>
                );
              })}
            </nav>
          )}
        </div>
      </div>

      {/* Mobile & Tablet Slide-Over Drawer */}
      {menuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />

          <aside
            aria-label="Mobile navigation menu"
            className="relative z-10 w-80 max-w-[85vw] bg-base-100 text-base-content h-dvh shadow-2xl flex flex-col justify-between border-l border-base-200"
          >
            {/* Top Drawer Header + User Profile & Login/Logout */}
            <div className="p-4 border-b border-base-200 space-y-3 shrink-0">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm uppercase tracking-wider text-base-content/70">
                  Menu
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="btn btn-ghost btn-xs btn-square"
                >
                  <HiX className="text-xl" />
                </button>
              </div>

              <div className="bg-base-200/70 rounded-lg p-3">
                {renderMobileAuthCard()}
              </div>
            </div>

            {/* Middle Scrollable All Categories */}
            <div className="flex-1 overflow-y-auto p-4 min-h-0">
              <h2 className="font-bold text-xs uppercase tracking-wider text-base-content/60 mb-2.5">
                All Categories
              </h2>

              {safeCategories.length > 0 ? (
                <ul className="flex flex-col gap-1">
                  {safeCategories.map((category) => {
                    const categoryHref = `/category/${category.category_id}`;
                    const isCatActive = pathname === categoryHref;
                    return (
                      <li key={category.category_id}>
                        <Link
                          href={categoryHref}
                          onClick={() => setMenuOpen(false)}
                          className={`block px-3 py-2.5 rounded-md text-sm transition-colors ${
                            isCatActive
                              ? "bg-red-500 text-white font-semibold"
                              : "text-base-content/85 hover:bg-base-200"
                          }`}
                        >
                          {category.category_name}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="text-xs text-base-content/60 py-2">
                  No categories available.
                </p>
              )}
            </div>

            {/* Bottom Horizontal Pages: Home, About, Career */}
            <div className="p-4 border-t border-base-200 bg-base-200/40 shrink-0">
              <nav
                aria-label="Site pages"
                className="flex items-center justify-around gap-2 text-sm"
              >
                <NavLink href="/" onClick={() => setMenuOpen(false)}>
                  Home
                </NavLink>
                <NavLink href="/about" onClick={() => setMenuOpen(false)}>
                  About
                </NavLink>
                <NavLink href="/career" onClick={() => setMenuOpen(false)}>
                  Career
                </NavLink>
              </nav>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
};

export default Navbar;