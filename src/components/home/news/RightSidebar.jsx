"use client";

import { authClient } from "@/lib/auth-client";
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

const RightSidebar = () => {
  const handleGoogleSignin = async () => {
    const data = await authClient.signIn.social({
      provider: "google",
    });
  };
  const handleGithubSignin = async () => {
    const data = await authClient.signIn.social({
      provider: "github",
    });
  };

  return (
    <div>
      <h2 className="font-bold text-lg mb-4">Login with</h2>
      <div className="flex flex-col gap-2">
        <button
          onClick={handleGoogleSignin}
          className="btn border-b-2 border-b-red-500"
        >
          <FcGoogle /> Login with Google
        </button>
      </div>
      <div className="flex flex-col gap-2 mt-2">
        <button
          onClick={handleGithubSignin}
          className="btn border-b-2 border-b-gray-600"
        >
          <FaGithub /> Login with GitHub
        </button>
      </div>
    </div>
  );
};

export default RightSidebar;
