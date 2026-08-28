import React, { useState, useRef, useEffect, useCallback } from "react";
import gsap from "gsap";
import {
  ArrowRight,
  Dumbbell,
  Layers,
  Timer,
} from "lucide-react";

/**
 * Slideshow - Perfectly Separated Left Text & Right Image for Laptops
 * - Laptop / Desktop: Athlete is guaranteed on the right half; Text is strictly constrained to 3 lines on the left.
 * - Mobile: Clean top rounded box + dedicated bottom text zone.
 */
export const Slideshow = ({
  slides = [],
  theme = {
    bg: "#3E0703",
    text: "#FFF0C4",
    accent: "#8C1007",
    accentHover: "#A4160C",
  },
  showNav = true,
  onSlideChange,
  className = "",
}) => {
  const [current, setCurrent] = useState(0);
  const currentRef = useRef(0);
  currentRef.current = current;

  const containerRef = useRef(null);
  const activeTimelineRef = useRef(null);
  const isAnimatingRef = useRef(false);
  const slidesRef = useRef([]);

  const getClipPaths = useCallback(() => {
    const isMobile = typeof window !== "undefined" && window.innerWidth <= 640;
    if (isMobile) {
      return {
        initial: "inset(0% 0% 0% 0% round 18px)",
        final: "inset(45% 45% 45% 45% round 18px)",
      };
    }
    return {
      initial: "circle(72% at 65% 50%)",
      final: "circle(12% at 65% 50%)",
    };
  }, []);

  const total = slides.length;

  // Format numbers e.g. 01, 02
  const formatNum = (num) => (num < 9 ? `0${num + 1}` : `${num + 1}`);

  // Navigate slides
  const navigate = useCallback(
    (direction) => {
      if (total <= 1) return;

      if (activeTimelineRef.current && activeTimelineRef.current.isActive()) {
        activeTimelineRef.current.progress(1);
      }

      isAnimatingRef.current = true;
      const clipPaths = getClipPaths();
      const fromIndex = currentRef.current;
      const nextIndex =
        direction === "next"
          ? fromIndex < total - 1
            ? fromIndex + 1
            : 0
          : fromIndex > 0
            ? fromIndex - 1
            : total - 1;

      const currentSlideEl = slidesRef.current[fromIndex];
      const upcomingSlideEl = slidesRef.current[nextIndex];

      if (!currentSlideEl || !upcomingSlideEl) {
        isAnimatingRef.current = false;
        setCurrent(nextIndex);
        return;
      }

      const currentImgWrap = currentSlideEl.querySelector(".slide__img-wrap");
      const currentImg = currentSlideEl.querySelector(".slide__img");
      const currentText = currentSlideEl.querySelectorAll(".text-row > span");
      const currentDetails = currentSlideEl.querySelectorAll(".slide__caption-item");

      const upcomingImgWrap = upcomingSlideEl.querySelector(".slide__img-wrap");
      const upcomingImg = upcomingSlideEl.querySelector(".slide__img");
      const upcomingText = upcomingSlideEl.querySelectorAll(".text-row > span");
      const upcomingDetails = upcomingSlideEl.querySelectorAll(".slide__caption-item");

      // Hide all other inactive slides completely
      slidesRef.current.forEach((slide, idx) => {
        if (idx !== fromIndex && idx !== nextIndex && slide) {
          slide.classList.remove("slide--current");
          gsap.set(slide, { opacity: 0, visibility: "hidden", pointerEvents: "none" });
        }
      });

      const tl = gsap.timeline({
        onStart: () => {
          upcomingSlideEl.classList.add("slide--current");
          gsap.set(upcomingSlideEl, { opacity: 1, visibility: "visible", pointerEvents: "auto" });
        },
        onComplete: () => {
          isAnimatingRef.current = false;
          activeTimelineRef.current = null;
          currentSlideEl.classList.remove("slide--current");
          gsap.set(currentSlideEl, { opacity: 0, visibility: "hidden", pointerEvents: "none" });
          setCurrent(nextIndex);
          if (onSlideChange) onSlideChange(nextIndex, total);
        },
      });

      activeTimelineRef.current = tl;

      tl.addLabel("start", 0)
        // Initial setup for upcoming slide
        .set(
          upcomingImgWrap,
          {
            y: direction === "next" ? "100%" : "-100%",
            clipPath: clipPaths.final,
          },
          "start"
        )
        .set(upcomingSlideEl, { opacity: 1, visibility: "visible" }, "start")
        .set(
          upcomingImg,
          { y: direction === "next" ? "-50%" : "50%" },
          "start"
        )
        .set(
          upcomingText,
          { y: direction === "next" ? "100%" : "-100%" },
          "start"
        )
        .set(
          upcomingDetails,
          { opacity: 0, y: direction === "next" ? 18 : -18 },
          "start"
        )

        // 1. Current slide: mask shrinks down, text & details slide out
        .to(
          currentImgWrap,
          {
            duration: 0.9,
            ease: "power3",
            clipPath: clipPaths.final,
            rotation: 0.001,
          },
          "start"
        )
        .to(
          currentText,
          {
            duration: 0.9,
            ease: "power3",
            y: direction === "next" ? "-100%" : "100%",
          },
          "start"
        )
        .to(
          currentDetails,
          {
            duration: 0.45,
            ease: "power3",
            opacity: 0,
            y: direction === "next" ? -12 : 12,
          },
          "start"
        )

        // 2. Position shift
        .to(
          currentImgWrap,
          {
            duration: 0.9,
            ease: "power2.inOut",
            y: direction === "next" ? "-100%" : "100%",
            rotation: 0.001,
          },
          "start+=0.5"
        )
        .to(
          currentImg,
          {
            duration: 0.9,
            ease: "power2.inOut",
            y: direction === "next" ? "50%" : "-50%",
          },
          "start+=0.5"
        )
        .to(
          upcomingImgWrap,
          {
            duration: 0.9,
            ease: "power2.inOut",
            y: "0%",
            rotation: 0.001,
          },
          "start+=0.5"
        )
        .to(
          upcomingImg,
          {
            duration: 0.9,
            ease: "power2.inOut",
            y: "0%",
          },
          "start+=0.5"
        )

        // 3. Upcoming slide: Mask EXPANDS
        .to(
          upcomingImgWrap,
          {
            duration: 1.3,
            ease: "expo.inOut",
            clipPath: clipPaths.initial,
          },
          "start+=1.0"
        )
        .to(
          upcomingText,
          {
            duration: 1.3,
            ease: "expo.inOut",
            y: "0%",
            rotation: 0.001,
            stagger: direction === "next" ? 0.08 : -0.08,
          },
          "start+=0.95"
        )
        .to(
          upcomingDetails,
          {
            duration: 0.85,
            ease: "expo.out",
            opacity: 1,
            y: 0,
            stagger: 0.06,
          },
          "start+=1.15"
        );
    },
    [total, getClipPaths, onSlideChange]
  );

  // Setup initial GSAP
  useEffect(() => {
    const clipPaths = getClipPaths();
    const ctx = gsap.context(() => {
      slidesRef.current.forEach((slideEl, index) => {
        if (!slideEl) return;
        const imgWrap = slideEl.querySelector(".slide__img-wrap");
        const details = slideEl.querySelectorAll(".slide__caption-item");
        const textSpans = slideEl.querySelectorAll(".text-row > span");

        if (index === current) {
          slideEl.classList.add("slide--current");
          gsap.set(slideEl, { opacity: 1, visibility: "visible", pointerEvents: "auto" });
          gsap.set(imgWrap, { y: "0%", clipPath: clipPaths.initial });
          gsap.set(details, { opacity: 1, y: 0 });
          gsap.set(textSpans, { y: "0%" });
        } else {
          slideEl.classList.remove("slide--current");
          gsap.set(slideEl, { opacity: 0, visibility: "hidden", pointerEvents: "none" });
          gsap.set(imgWrap, { clipPath: clipPaths.final });
          gsap.set(details, { opacity: 0, y: 0 });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, [current, getClipPaths]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowRight") navigate("next");
      if (e.key === "ArrowLeft") navigate("prev");
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [navigate]);

  if (!slides || slides.length === 0) return null;

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden bg-[#3E0703] text-[#FFF0C4] ${className}`}
      style={{
        "--slideshow-bg": theme.bg || "#3E0703",
        "--slideshow-text": theme.text || "#FFF0C4",
        "--slideshow-accent": theme.accent || "#8C1007",
      }}
    >
      <style>{`
        .slideshow-root {
          position: relative;
          width: 100%;
          height: 500px;
          min-height: 500px;
          max-height: 520px;
          overflow: hidden;
          background-color: var(--slideshow-bg);
          box-sizing: border-box;
        }

        .slide-viewport {
          position: relative;
          width: 100%;
          height: 100%;
          overflow: hidden;
        }

        .slide-item {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          margin: 0;
          display: flex;
          align-items: center;
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
        }

        .slide-item.slide--current {
          opacity: 1;
          visibility: visible;
          pointer-events: auto;
        }

        /* Desktop: Dedicated Right-Side Image Container */
        .slide__img-wrap {
          position: absolute;
          top: 0;
          right: 0;
          width: 58%;
          height: 100%;
          overflow: hidden;
          will-change: transform, clip-path;
          z-index: 1;
        }

        /* Centered High-Definition Athlete Image inside Right Container */
        .slide__img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center center;
          background-repeat: no-repeat;
          will-change: transform;
          opacity: 1 !important;
          filter: contrast(1.05) brightness(1.02);
        }

        /* Desktop: Dedicated Left-Side Text Container */
        .slide__caption {
          position: relative;
          width: 100%;
          max-width: 1220px;
          margin: 0 auto;
          padding: 0 2.5rem;
          z-index: 10;
          box-sizing: border-box;
          pointer-events: none;
        }

        .slide__text-box {
          max-width: 400px;
          pointer-events: auto;
        }

        @media (min-width: 768px) {
          .slide__caption {
            padding: 0 3.5rem;
          }
        }

        .text-row {
          display: block;
          position: relative;
          overflow: hidden;
          white-space: nowrap;
        }

        .text-row > span {
          display: block;
          position: relative;
          padding: 0.1rem 0;
          will-change: transform;
        }

        .headline-text {
          margin: 0;
          font-size: clamp(2.1rem, 3.6vw, 3.2rem);
          line-height: 0.92;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: -0.05em;
          color: var(--slideshow-text);
        }

        /* 3-Line Description Paragraph with High Readability */
        .slide__description {
          font-size: 13px;
          font-weight: 400;
          line-height: 1.6;
          color: rgba(255, 240, 196, 0.85);
          max-width: 370px;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        /* Navigation Controls */
        .slides-nav {
          position: absolute;
          bottom: 1.5rem;
          right: 2rem;
          z-index: 40;
          display: flex;
          align-items: center;
          gap: 0.65rem;
        }

        .slides-nav__button {
          background: rgba(38, 4, 2, 0.85);
          border: 1px solid rgba(255, 240, 196, 0.22);
          backdrop-filter: blur(12px);
          border-radius: 12px;
          cursor: pointer;
          width: 42px;
          height: 42px;
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
        }

        .slides-nav__button:hover {
          transform: translateY(-2px);
          background: #8C1007;
          border-color: #8C1007;
          box-shadow: 0 6px 20px rgba(140, 16, 7, 0.45);
        }

        .slides-nav__button:active {
          transform: scale(0.95);
        }

        .slides-nav__button svg {
          width: 20px;
          height: 12px;
          fill: #FFF0C4;
        }

        .slides-nav__index {
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.82rem;
          font-weight: 700;
          color: #FFF0C4;
          background: rgba(38, 4, 2, 0.85);
          border: 1px solid rgba(255, 240, 196, 0.2);
          backdrop-filter: blur(12px);
          border-radius: 999px;
          padding: 0.5rem 1rem;
          letter-spacing: 0.08em;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
        }

        /* ================= MOBILE VIEWPORT (<= 640px) ================= */
        @media (max-width: 640px) {
          .slideshow-root {
            height: 640px;
            min-height: 640px;
            max-height: 660px;
          }

          .slide-item {
            flex-direction: column;
            justify-content: flex-start;
            align-items: stretch;
            padding: 1rem 1rem 4.5rem 1rem;
            box-sizing: border-box;
          }

          /* Clean Top Rounded Box */
          .slide__img-wrap {
            position: relative;
            top: unset;
            right: unset;
            width: 100%;
            height: 230px;
            min-height: 230px;
            border-radius: 18px;
            border: 1px solid rgba(255, 240, 196, 0.12);
            overflow: hidden;
            margin-bottom: 1.1rem;
          }

          .slide__img {
            background-position: center center !important;
            border-radius: 18px;
          }

          /* Dedicated Bottom Text Section */
          .slide__caption {
            position: relative;
            padding: 0;
            width: 100%;
            z-index: 10;
          }

          .slide__text-box {
            max-width: 100%;
          }

          .headline-text {
            font-size: 1.85rem;
            line-height: 0.95;
          }

          .slide__description {
            font-size: 12.5px !important;
            line-height: 1.55 !important;
            max-width: 100% !important;
            margin-top: 0.55rem !important;
          }

          .slides-nav {
            bottom: 1rem;
            left: 1rem;
            right: 1rem;
            justify-content: space-between;
          }

          .slides-nav__button {
            width: 38px;
            height: 38px;
          }

          .slides-nav__index {
            padding: 0.4rem 0.85rem;
            font-size: 0.76rem;
          }
        }
      `}</style>

      <div className="slideshow-root">
        {/* Ambient Glow */}
        <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-[#8C1007]/20 blur-[90px]" />

        {/* Slides Viewport */}
        <div className="slide-viewport">
          {slides.map((slide, index) => {
            const Icon = slide.icon || Dumbbell;

            return (
              <div
                key={slide.id || index}
                ref={(el) => (slidesRef.current[index] = el)}
                className={`slide-item ${index === 0 ? "slide--current" : ""}`}
              >
                {/* Right-Side Image Wrap on Laptops */}
                <div className="slide__img-wrap">
                  <div
                    className="slide__img"
                    style={{
                      backgroundImage: `url(${slide.image})`,
                    }}
                  />
                </div>

                {/* Left-Side Slide Caption */}
                <div className="slide__caption">
                  <div className="slide__text-box">
                    {/* Meta pill */}
                    <div className="slide__caption-item mb-2 sm:mb-3">
                      <div className="inline-flex items-center gap-2 rounded-full border border-[#FFF0C4]/15 bg-[#FFF0C4]/[0.05] px-3 py-1 backdrop-blur-md">
                        <span className="text-[8.5px] font-black uppercase tracking-[0.2em] text-[#8C1007]">
                          PROGRAM {slide.id}
                        </span>
                        <span className="text-[#FFF0C4]/30">·</span>
                        <span className="text-[8.5px] font-bold uppercase tracking-[0.16em] text-[#FFF0C4]/80">
                          {slide.tag || "Featured System"}
                        </span>
                      </div>
                    </div>

                    {/* Headline with animated text rows */}
                    <h3 className="headline-text">
                      <span className="text-row">
                        <span>
                          {slide.titleLine1 ||
                            (typeof slide.title === "string"
                              ? slide.title.split(" ")[0]
                              : "TRAIN")}
                        </span>
                      </span>
                      <span className="text-row">
                        <span className="text-[#8C1007]">
                          {slide.titleLine2 ||
                            (typeof slide.title === "string"
                              ? slide.title.split(" ").slice(1).join(" ")
                              : "SYSTEM")}
                        </span>
                      </span>
                    </h3>

                    {/* Program Badges */}
                    <div className="slide__caption-item mt-2 flex flex-wrap items-center gap-1.5 sm:mt-3.5 sm:gap-2">
                      {slide.duration && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFF0C4]/12 bg-[#FFF0C4]/[0.07] px-2.5 py-1 text-[10px] font-semibold text-[#FFF0C4]/85 backdrop-blur-sm sm:text-[11px]">
                          <Timer size={11.5} className="text-[#8C1007]" />
                          {slide.duration}
                        </span>
                      )}
                      {slide.split && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFF0C4]/12 bg-[#FFF0C4]/[0.07] px-2.5 py-1 text-[10px] font-semibold text-[#FFF0C4]/85 backdrop-blur-sm sm:text-[11px]">
                          <Layers size={11.5} className="text-[#8C1007]" />
                          {slide.split}
                        </span>
                      )}
                      {slide.difficulty && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFF0C4]/12 bg-[#FFF0C4]/[0.07] px-2.5 py-1 text-[10px] font-semibold text-[#FFF0C4]/85 backdrop-blur-sm sm:text-[11px]">
                          <Icon size={11.5} className="text-[#8C1007]" />
                          {slide.difficulty}
                        </span>
                      )}
                    </div>

                    {/* Description Paragraph (Clamped to 3 lines, constrained to left text area) */}
                    {slide.description && (
                      <div className="slide__caption-item">
                        <p className="slide__description mt-2.5 sm:mt-3.5">
                          {slide.description}
                        </p>
                      </div>
                    )}

                    {/* CTA Link */}
                    {(slide.linkText || slide.linkUrl) && (
                      <div className="slide__caption-item mt-3.5 sm:mt-4">
                        <a
                          className="slides__caption-link group inline-flex items-center gap-2 rounded-[12px] bg-[#8C1007] px-4 py-2.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#FFF0C4] shadow-[0_6px_20px_rgba(140,16,7,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#A4160C] hover:shadow-[0_10px_24px_rgba(140,16,7,0.5)] sm:text-[11px]"
                          href={slide.linkUrl || "#contact"}
                          onClick={(e) => {
                            if (slide.onClick) {
                              e.preventDefault();
                              slide.onClick(slide, index);
                            }
                          }}
                        >
                          <span>{slide.linkText || "Explore Program"}</span>
                          <ArrowRight
                            size={13}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                          />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation Controls */}
        {showNav && total > 1 && (
          <nav className="slides-nav" aria-label="Slideshow navigation">
            <button
              className="slides-nav__button slides-nav__button--prev"
              onClick={() => navigate("prev")}
              aria-label="Previous slide"
              type="button"
            >
              <svg viewBox="0 0 55 25">
                <path d="M1.176 11.532a.5.5 0 00-.352.936c5.228 1.96 9.475 5.555 12.752 10.797a.5.5 0 00.848-.53c-3.39-5.424-7.81-9.163-13.248-11.203z" />
                <path d="M1.176 12.468a.5.5 0 01-.352-.936C6.052 9.572 10.3 5.978 13.576.735a.5.5 0 01.848.53c-3.39 5.424-7.81 9.163-13.248 11.203z" />
                <path d="M1 12.5a.5.5 0 110-1h53a.5.5 0 110 1H1z" />
              </svg>
            </button>

            <button
              className="slides-nav__button slides-nav__button--next"
              onClick={() => navigate("next")}
              aria-label="Next slide"
              type="button"
            >
              <svg viewBox="0 0 55 25">
                <path d="M53.824 11.532a.5.5 0 01.352.936c-5.228 1.96-9.475 5.555-12.752 10.797a.5.5 0 01-.848-.53c3.39-5.424 7.81-9.163 13.248-11.203z" />
                <path d="M53.824 12.468a.5.5 0 00.352-.936C48.948 9.572 44.7 5.978 41.424.735a.5.5 0 00-.848.53c3.39 5.424 7.81 9.163 13.248 11.203z" />
                <path d="M54 12.5a.5.5 0 100-1H1a.5.5 0 100 1h53z" />
              </svg>
            </button>

            <div className="slides-nav__index">
              <span className="inline-block min-w-[1.2rem] text-right text-[#FFF0C4]">
                {formatNum(current)}
              </span>
              <span className="mx-1 opacity-30 text-[#FFF0C4]">/</span>
              <span className="inline-block min-w-[1.2rem] text-left text-[#FFF0C4]/60">
                {total < 10 ? `0${total}` : total}
              </span>
            </div>
          </nav>
        )}
      </div>
    </div>
  );
};

export default Slideshow;
