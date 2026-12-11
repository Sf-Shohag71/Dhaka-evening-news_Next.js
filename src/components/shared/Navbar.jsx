import userAvater from "@/assets/user.png";
import Image from "next/image";
import NavLink from "./NavLink";

const Navbar = () => {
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
      <div className="flex justify-between items-center gap-2">
        <Image src={userAvater} alt="user-profile" width={30} height={30} />
        <NavLink href="/login">
          <button className="btn bg-red-500 text-white px-5">Login</button>
        </NavLink>
      </div>
    </div>
  );
};

export default Navbar;
