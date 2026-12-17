// "use client";

// import { authClient } from "@/lib/auth-client";
// import { FaGithub } from "react-icons/fa";
// import { FcGoogle } from "react-icons/fc";

// const RightSidebar = () => {
//   const handleGoogleSignin = async () => {
//     const data = await authClient.signIn.social({
//       provider: "google",
//     });
//   };
//   const handleGithubSignin = async () => {
//     const data = await authClient.signIn.social({
//       provider: "github",
//     });
//   };

//   return (
//     <div>
//       <h2 className="font-bold text-lg mb-4">Login with</h2>
//       <div className="flex flex-col gap-2">
//         <button
//           onClick={handleGoogleSignin}
//           className="btn border-b-2 border-b-red-500"
//         >
//           <FcGoogle /> Login with Google
//         </button>
//       </div>
//       <div className="flex flex-col gap-2 mt-2">
//         <button
//           onClick={handleGithubSignin}
//           className="btn border-b-2 border-b-gray-600"
//         >
//           <FaGithub /> Login with GitHub
//         </button>
//       </div>
//     </div>
//   );
// };

// export default RightSidebar;

"use client";

import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import { useState } from "react";
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import rightBgImg from "../../../assets/bg.png";
import classImg from "../../../assets/class.png";
import playgroundImg from "../../../assets/playground.png";
import swimmingImg from "../../../assets/swimming.png";

const qZoneItems = [
  {
    id: "swimming",
    label: "Swimming",
    src: swimmingImg,
  },
  {
    id: "class",
    label: "Class",
    src: classImg,
  },
  {
    id: "playground",
    label: "Play Ground",
    src: playgroundImg,
  },
  {
    id: "rightBgImg",
    label: "Right background image",
    src: rightBgImg,
  },
];

const RightSidebar = () => {
  const [loadingProvider, setLoadingProvider] = useState(null);
  const [authError, setAuthError] = useState("");

  const handleSocialSignin = async (provider) => {
    if (loadingProvider) return;
    setLoadingProvider(provider);
    setAuthError("");

    try {
      const res = await authClient.signIn.social({
        provider,
        callbackURL: "/",
      });

      if (res?.error) {
        console.error(`${provider} sign-in error:`, res.error);
        const text =
          typeof res.error === "string"
            ? res.error
            : res.error?.message ||
              res.error?.statusText ||
              `Failed to start ${provider} sign-in.`;
        setAuthError(text);
        setLoadingProvider(null);
        return;
      }

      if (res?.data?.url && typeof window !== "undefined") {
        window.location.href = res.data.url;
      }
    } catch (err) {
      console.error(`${provider} sign-in failed:`, err);
      setAuthError(
        err?.message || `Unexpected error during ${provider} sign-in.`
      );
      setLoadingProvider(null);
    }
  };

  const isGoogleLoading = loadingProvider === "google";
  const isGithubLoading = loadingProvider === "github";
  const isAnyLoading = Boolean(loadingProvider);

  return (
    <aside className="space-y-6 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:slim-scrollbar lg:pr-1">
      {/* Login Section */}
      <div>
        <h2 className="font-bold text-lg text-base-content mb-3">Login with</h2>
        <div className="flex flex-col gap-2">
          <button
            type="button"
            disabled={isAnyLoading}
            aria-busy={isGoogleLoading}
            onClick={() => handleSocialSignin("google")}
            className={`btn btn-outline w-full justify-center gap-2 border-base-300 transition-opacity ${
              isGoogleLoading
                ? "opacity-75 border-red-500"
                : "hover:border-red-500 hover:bg-red-500/10"
            }`}
          >
            {isGoogleLoading ? (
              <>
                <span
                  className="loading loading-bars loading-xs text-red-500"
                  aria-hidden="true"
                />
                <span>Redirecting to Google...</span>
              </>
            ) : (
              <>
                <FcGoogle className="text-lg" />
                <span>Login with Google</span>
              </>
            )}
          </button>

          <button
            type="button"
            disabled={isAnyLoading}
            aria-busy={isGithubLoading}
            onClick={() => handleSocialSignin("github")}
            className={`btn btn-outline w-full justify-center gap-2 border-base-300 transition-opacity ${
              isGithubLoading
                ? "opacity-75 border-base-content"
                : "hover:border-base-content hover:bg-base-200"
            }`}
          >
            {isGithubLoading ? (
              <>
                <span
                  className="loading loading-bars loading-xs"
                  aria-hidden="true"
                />
                <span>Redirecting to GitHub...</span>
              </>
            ) : (
              <>
                <FaGithub className="text-lg" />
                <span>Login with GitHub</span>
              </>
            )}
          </button>
        </div>

        {authError && (
          <p role="alert" className="mt-2 text-xs text-error font-medium">
            {authError}
          </p>
        )}
      </div>

      {/* Q-Zone Section */}
      <section className="bg-base-200/70 rounded-box p-4 border border-base-200">
        <h2 className="font-bold text-lg text-base-content mb-4">Q-Zone</h2>
        <div className="flex flex-col gap-4">
          {qZoneItems.map((item) => (
            <div
              key={item.id}
              className="flex justify-center transition-transform duration-200 hover:-translate-y-0.5"
            >
              <Image
                src={item.src}
                alt={item.label}
                className="w-full h-auto object-contain rounded-xl"
              />
            </div>
          ))}
        </div>
      </section>
    </aside>
  );
};

export default RightSidebar;