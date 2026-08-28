import React from "react";
import { Dumbbell, Flame, Gauge, Trophy } from "lucide-react";
import Slideshow from "./Slideshow";

const programsData = [
  {
    id: "01",
    tag: "Hypertrophy System",
    titleLine1: "MASS",
    titleLine2: "BUILDER",
    duration: "8 Weeks",
    difficulty: "Intermediate",
    split: "Push · Pull · Legs",
    description:
      "A structured hypertrophy-focused routine built around progressive overload, compound lifts and consistent weekly volume.",
    image:
      "https://hips.hearstapps.com/hmg-prod/images/body-builder-actor-and-future-governor-of-california-arnold-news-photo-83149193-1567695732.jpg",
    linkText: "Join Mass Builder",
    linkUrl: "#contact",
    icon: Dumbbell,
  },
  {
    id: "02",
    tag: "Strength Protocol",
    titleLine1: "STRENGTH",
    titleLine2: "FOUNDATION",
    duration: "6 Weeks",
    difficulty: "Beginner",
    split: "Upper · Lower",
    description:
      "Build a stronger base with controlled progression, core barbell movements and proper movement patterns.",
    image:
      "https://i.pinimg.com/736x/1e/3d/28/1e3d28d5a15a5f70002dec764ed2352e.jpg",
    linkText: "Start Foundation",
    linkUrl: "#contact",
    icon: Trophy,
  },
  {
    id: "03",
    tag: "Lean Hypertrophy",
    titleLine1: "LEAN",
    titleLine2: "BULK",
    duration: "10 Weeks",
    difficulty: "Intermediate",
    split: "4 Day Split",
    description:
      "A balanced routine for gradual muscle gain while keeping training quality, recovery and conditioning in check.",
    image:
      "https://howtobefit.com/coach-blog/wp-content/uploads/2020/07/How-to-Build-Lean-Muscle.mbf_.960-715x358-1.jpg",
    linkText: "Explore Lean Bulk",
    linkUrl: "#contact",
    icon: Flame,
  },
  {
    id: "04",
    tag: "Peak Performance",
    titleLine1: "POWER &",
    titleLine2: "SIZE",
    duration: "12 Weeks",
    difficulty: "Advanced",
    split: "Strength + Hypertrophy",
    description:
      "A higher-intensity plan combining heavy compounds with targeted accessory work for size and performance.",
    image:
      "https://static.vecteezy.com/system/resources/previews/059/510/872/non_2x/dramatic-image-of-bodybuilder-under-spotlight-showcasing-strength-and-determination-free-photo.jpeg",
    linkText: "Unlock Power & Size",
    linkUrl: "#contact",
    icon: Gauge,
  },
];

const Programs = () => {
  return (
    <section
      id="programs"
      className="relative overflow-hidden px-3 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-[1220px]">
        {/* SECTION HEADER */}
        <div className="mb-8 grid items-end gap-5 sm:mb-10 lg:grid-cols-[1fr_auto]">
          <div>
            <div className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#8C1007]" />
              <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#FFF0C4]/60">
                Veer Training Systems
              </p>
            </div>

            <h2 className="mt-3 text-[clamp(2.4rem,5vw,4.5rem)] font-black uppercase leading-[0.9] tracking-[-0.055em] text-[#FFF0C4]">
              Train with
              <br />
              <span className="text-[#8C1007]">purpose.</span>
            </h2>
          </div>

          <p className="max-w-[420px] text-[12px] leading-[1.8] text-[#FFF0C4]/50 sm:text-[13px]">
            Choose a training structure that matches your current level and
            bulking goal. Focus on consistency, progression and recovery.
          </p>
        </div>

        {/* SLIDESHOW COMPONENT */}
        <div className="overflow-hidden rounded-[26px] border border-[#FFF0C4]/12 shadow-[0_20px_60px_rgba(0,0,0,0.35)] sm:rounded-[32px]">
          <Slideshow slides={programsData} />
        </div>
      </div>
    </section>
  );
};

export default Programs;