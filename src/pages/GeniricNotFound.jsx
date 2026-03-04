import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

// Assets: prefer public/ for static URLs so CSS background works well
// If using Vite/CRA, place files in public/notfoundpage/...
const BG_URL = "/notfoundpage/bg.png";
const BEE_GIF = "/lottie/beevv.gif"; // keep small; consider MP4/WebM for perf

export default function GenericNotFound() {
  const beeRef = useRef(null);
  const navigate = useNavigate();

  // Respect prefers-reduced-motion
  useGSAP(() => {
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reduceMotion && beeRef.current) {
      gsap.to(beeRef.current, {
        x: "5vw",
        duration: 1,
        ease: "power1.inOut",
        repeat: -1,
        yoyo: true,
      });
    }
  }, []);

  // Calculate min-height with safe areas for iOS notch
  const pageStyle = {
    backgroundImage: `image-set(url(${BG_URL}) 1x)`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    minHeight: "100svh",
  };

  return (
    <div
      style={pageStyle}
      className="
        relative
        flex
        items-center
        justify-center
        text-black
        antialiased
        selection:bg-orange-200 selection:text-black
        px-4
        py-safe
      "
    >
      {/* Soft overlay for contrast on busy backgrounds */}
      <div className="absolute inset-0 bg-white/70 backdrop-blur-[1px] dark:bg-black/40 pointer-events-none" />

      <main
        className="
          relative
          z-10
          flex
          flex-col
          items-center
          gap-4
          sm:gap-6
          md:gap-8
          text-center
          max-w-[min(92ch,90vw)]
        "
      >
        <img
          ref={beeRef}
          src={BEE_GIF}
          alt="Flying bee animation"
          width={228}
          height={228}
          loading="eager"
          decoding="async"
          className="
            block
            h-auto
            w-[160px]
            sm:w-[192px]
            md:w-[228px]
            select-none
            drop-shadow
          "
          style={{ imageRendering: "auto", willChange: "transform" }}
        />

        <h1
          className="
            font-extrabold
            leading-tight
            tracking-tight
            text-balance
            text-3xl
            sm:text-4xl
            md:text-5xl
            [text-wrap:balance]
          "
        >
          Looks like a little detour… 😅
        </h1>

        <p
          className="
            text-neutral-700
            dark:text-neutral-200
            font-medium
            text-base
            sm:text-lg
            md:text-xl
            max-w-prose
          "
        >
          No worries—this page is just around the corner!
        </p>

        <div
          className="
            mt-2
            flex
            gap-3
            sm:gap-4
            flex-wrap
            justify-center
          "
        >
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="
              inline-flex items-center gap-2
              px-4 py-2
              rounded-lg
              border-2
              border-orange-500
              bg-white
              text-orange-600
              font-semibold
              text-base
              sm:text-lg
              hover:bg-orange-50
              active:scale-[0.99]
              transition
              focus:outline-none
              focus-visible:ring-2
              focus-visible:ring-orange-500
              focus-visible:ring-offset-2
            "
            aria-label="Go back to previous page"
          >
            <ArrowLeft className="size-5 sm:size-6" color="#FF5500" />
            <span>Go Back</span>
          </button>

          <button
            type="button"
            onClick={() => navigate("/login")}
            className="
              inline-flex items-center
              px-4 py-2
              rounded-lg
              bg-orange-500
              text-white
              font-semibold
              text-base
              sm:text-lg
              hover:bg-[#E04B00]
              active:scale-[0.99]
              transition
              focus:outline-none
              focus-visible:ring-2
              focus-visible:ring-orange-500
              focus-visible:ring-offset-2
            "
            aria-label="Go to home page"
          >
            Go Home
          </button>
        </div>

        {/* Optional helper links for UX */}
        <nav className="mt-4 text-sm text-neutral-600 dark:text-neutral-300">
          <ul className="flex gap-4 justify-center flex-wrap">
            <li>
              <a
                className="underline hover:no-underline"
                href="/"
              >
                Homepage
              </a>
            </li>
            <li>
              {/* <a
                className="underline hover:no-underline"
                href="/search"
              >
                Try search
              </a> */}
            </li>
            <li>
              <a
                className="underline hover:no-underline"
                href='/Contact'
              >
                Contact support
              </a>
            </li>
          </ul>
        </nav>
      </main>
    </div>
  );
}
