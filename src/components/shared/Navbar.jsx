"use client";

import userAvater from "@/assets/user.png";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import Link from "next/link";
import NavLink from "./NavLink";

const Navbar = () => {
  const { data: session, isPending } = authClient.useSession();
  const currentUser = session?.user;
  // console.log("current user", currentUser, isPending);

  return (
    <div className="flex justify-between items-center container mx-auto mt-6 gap-4">
      <div></div>
      <ul className="flex justify-between items-center gap-3 text-gray-700">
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
      {isPending ? (
        <span className="loading loading-ring loading-xl"></span>
      ) : currentUser ? (
        <div className="flex justify-between items-center gap-2">
          <p>{currentUser?.name}</p>
          <Image
          className="rounded-full"
            src={currentUser?.image || userAvater}
            alt="user-profile"
            width={40}
            height={40}
          />
          <Link href="/">
            <button
              onClick={async () => await authClient.signOut()}
              className="btn bg-red-500 text-white px-5"
            >
              Logout
            </button>
          </Link>
        </div>
      ) : (
        <Link href="/login">
          <button className="btn bg-red-500 text-white px-5">Login</button>
        </Link>
      )}
    </div>
  );
};

export default Navbar;
