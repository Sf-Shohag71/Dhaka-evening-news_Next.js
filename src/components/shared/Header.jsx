"use client";

import logo from "@/assets/logo.png";
import { format } from "date-fns";
import Image from "next/image";

const Header = () => {
  return (
    <div className="hidden lg:block text-center py-8 space-y-2">
      <Image
        className="mx-auto"
        src={logo}
        width={500}
        height={300}
        alt="logo"
      />
      <p className="text-gray-600">Journalism Without Fear or Favour</p>
      <p suppressHydrationWarning>
        {format(new Date(), "EEEE, MMMM dd, yyyy")}
      </p>
    </div>
  );
};

export default Header;