"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";

const NotFoundPage = () => {
  const router = useRouter();

  return (
    <main className="min-h-[80vh] flex flex-col items-center justify-center gap-8 px-6 text-center">
      {/* The "0" is a lost dot drifting outside its orbit */}
      <div
        className="flex items-center justify-center gap-2 sm:gap-4 font-black leading-none text-base-content select-none"
        aria-hidden="true"
      >
        <span className="text-8xl sm:text-9xl">4</span>

        <svg
          viewBox="0 0 120 120"
          className="w-20 h-20 sm:w-28 sm:h-28 overflow-visible"
          fill="none"
        >
          <circle
            cx="60"
            cy="60"
            r="46"
            className="stroke-primary"
            strokeWidth="10"
            strokeDasharray="210 80"
            strokeLinecap="round"
            transform="rotate(-60 60 60)"
          />
          <circle cx="104" cy="22" r="8" className="fill-secondary lost-dot" />
        </svg>

        <span className="text-8xl sm:text-9xl">4</span>
      </div>

      <div className="max-w-md space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold">
          We couldn’t find that page
        </h1>
        <p className="text-base-content/70">
          The link may be broken, or the page may have been moved or deleted.
          Check the address, or head back to somewhere familiar.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link href="/" className="btn btn-error text-white">
          Go back home
        </Link>
        <button
          type="button"
          onClick={() => router.back()}
          className="btn btn-ghost"
        >
          Previous page
        </button>
      </div>

      <style jsx>{`
        .lost-dot {
          animation: drift 4s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }
        @keyframes drift {
          0%,
          100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(8px, -6px);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .lost-dot {
            animation: none;
          }
        }
      `}</style>
    </main>
  );
};

export default NotFoundPage;
