import { motion } from "framer-motion";
import { ArrowRight, Dumbbell, MapPin, Star } from "lucide-react";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden px-4 pb-6 pt-[98px] sm:px-6 lg:px-8 lg:pb-8 lg:pt-[104px]"
    >
      {/* BACKGROUND GLOW */}

      <div className="pointer-events-none absolute -left-32 top-[30%] h-[300px] w-[300px] rounded-full bg-[#8C1007]/10 blur-[110px]" />

      <div className="pointer-events-none absolute -bottom-36 right-[-70px] h-[340px] w-[340px] rounded-full bg-[#660B05]/35 blur-[110px]" />

      {/* GRID BACKGROUND */}

      <div className="pointer-events-none absolute inset-0 opacity-[0.022]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(#FFF0C4 1px, transparent 1px), linear-gradient(90deg, #FFF0C4 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
      </div>

      {/* HERO CONTAINER */}

      <div className="relative mx-auto grid w-full max-w-[1220px] items-center gap-8 lg:grid-cols-[1fr_0.72fr] lg:gap-12 xl:gap-14">
        {/* ================= LEFT ================= */}

        <div className="max-w-[610px]">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#FFF0C4]/10 bg-[#FFF0C4]/[0.04] px-3 py-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#8C1007]" />

            <span className="text-[8px] font-semibold uppercase tracking-[0.22em] text-[#FFF0C4]/60">
              Veer Fitness Pro · Hosapete
            </span>
          </motion.div>

          {/* HEADING */}

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              mt-5
              text-[clamp(2.8rem,4.8vw,5.2rem)]
              font-black
              uppercase
              leading-[0.86]
              tracking-[-0.06em]
              text-[#FFF0C4]
            "
          >
            Build
            <br />
            <div className="flex items-center gap-4">
              <span>Size.</span>

              <span className="hidden h-[2px] flex-1 bg-[#8C1007] sm:block" />
            </div>
            <span className="text-[#8C1007]">Build</span>
            <br />
            Strength.
          </motion.h1>

          {/* DESCRIPTION + RATING */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: 0.28,
              duration: 0.65,
            }}
            className="mt-5 grid max-w-[590px] gap-5 border-t border-[#FFF0C4]/10 pt-4 sm:grid-cols-[1fr_auto]"
          >
            <p className="max-w-[420px] text-[11px] font-light leading-[1.75] text-[#FFF0C4]/50 sm:text-[12px]">
              Strength-focused training and structured bulking programs designed
              to help you train consistently, progressively and with purpose.
            </p>

            <div className="flex items-center gap-2 sm:border-l sm:border-[#FFF0C4]/10 sm:pl-5">
              <Star size={13} fill="currentColor" className="text-[#FFF0C4]" />

              <div>
                <p className="text-[14px] font-bold leading-none text-[#FFF0C4]">
                  4.9
                </p>

                <p className="mt-1 text-[6px] uppercase tracking-[0.14em] text-[#FFF0C4]/35">
                  Google rating
                </p>
              </div>
            </div>
          </motion.div>

          {/* BUTTONS */}

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.38,
              duration: 0.55,
            }}
            className="mt-5 flex flex-col gap-2.5 sm:flex-row"
          >
            <a
              href="#programs"
              className="
                group
                flex
                h-[46px]
                items-center
                justify-between
                rounded-[13px]
                bg-[#8C1007]
                px-4
                text-[#FFF0C4]
                transition-all
                duration-300
                hover:-translate-y-1
                hover:bg-[#A4160C]
                sm:w-[180px]
              "
            >
              <span className="text-[8px] font-bold uppercase tracking-[0.15em]">
                Explore Programs
              </span>

              <ArrowRight
                size={13}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>

            <a
              href="#contact"
              className="
                flex
                h-[46px]
                items-center
                justify-between
                rounded-[13px]
                border
                border-[#FFF0C4]/15
                px-4
                text-[#FFF0C4]
                transition-all
                duration-300
                hover:bg-[#FFF0C4]/[0.05]
                sm:w-[165px]
              "
            >
              <span className="text-[8px] font-bold uppercase tracking-[0.15em]">
                Visit the Gym
              </span>

              <MapPin size={13} />
            </a>
          </motion.div>
        </div>

        {/* ================= RIGHT CARD ================= */}

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.12,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            relative
            mx-auto
            w-full
            max-w-[390px]
            lg:mx-0
            lg:ml-auto
          "
        >
          <div
            className="
              relative
              min-h-[410px]
              overflow-hidden
              rounded-[28px]
              border
              border-[#FFF0C4]/10
              bg-[#660B05]
              p-4
              sm:min-h-[430px]
              sm:p-5
              lg:min-h-[450px]
            "
          >
            {/* BACKGROUND VF */}

            <div className="pointer-events-none absolute -right-3 top-4 select-none text-[100px] font-black leading-none tracking-[-0.08em] text-[#FFF0C4]/[0.025]">
              VF
            </div>

            <div className="relative flex min-h-[378px] flex-col justify-between sm:min-h-[390px] lg:min-h-[408px]">
              {/* CARD TOP */}

              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[6px] font-semibold uppercase tracking-[0.2em] text-[#FFF0C4]/35">
                    Strength Facility
                  </p>

                  <h2 className="mt-2 text-[16px] font-bold leading-[1.05] tracking-[-0.035em] text-[#FFF0C4]">
                    Train harder.
                    <br />
                    Progress smarter.
                  </h2>
                </div>

                <div className="flex h-9 w-9 items-center justify-center rounded-[12px] bg-[#FFF0C4] text-[#3E0703]">
                  <Dumbbell size={15} />
                </div>
              </div>

              {/* LOGO AREA */}

              <div className="relative mx-auto flex h-[170px] w-[170px] items-center justify-center sm:h-[185px] sm:w-[185px]">
                <div className="absolute inset-0 rounded-full border border-[#FFF0C4]/10" />

                <div className="absolute inset-[13px] rounded-full border border-dashed border-[#FFF0C4]/10" />

                <div className="absolute left-1/2 top-[-16px] h-[32px] w-px bg-[#FFF0C4]/15" />

                <div className="absolute bottom-[-16px] left-1/2 h-[32px] w-px bg-[#FFF0C4]/15" />

                <img
                  src="/images/veer-logo.png"
                  alt="Veer Fitness Pro"
                  className="relative z-10 w-[105px] sm:w-[115px]"
                />
              </div>

              {/* STATS */}

              <div>
                <div className="grid grid-cols-3 border-y border-[#FFF0C4]/10">
                  <div className="py-3">
                    <p className="text-[15px] font-bold text-[#FFF0C4]">4.9</p>

                    <p className="mt-1 text-[5px] uppercase tracking-[0.13em] text-[#FFF0C4]/30">
                      Rating
                    </p>
                  </div>

                  <div className="border-x border-[#FFF0C4]/10 px-3 py-3">
                    <p className="text-[15px] font-bold text-[#FFF0C4]">112+</p>

                    <p className="mt-1 text-[5px] uppercase tracking-[0.13em] text-[#FFF0C4]/30">
                      Reviews
                    </p>
                  </div>

                  <div className="pl-3 pt-3">
                    <p className="text-[15px] font-bold text-[#FFF0C4]">PRO</p>

                    <p className="mt-1 text-[5px] uppercase tracking-[0.13em] text-[#FFF0C4]/30">
                      Facility
                    </p>
                  </div>
                </div>

                {/* LOCATION */}

                <div className="mt-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <MapPin size={10} className="shrink-0 text-[#FFF0C4]/40" />

                    <span className="text-[7px] text-[#FFF0C4]/40">
                      College Road, Hosapete
                    </span>
                  </div>

                  <span className="text-[6px] font-semibold uppercase tracking-[0.16em] text-[#FFF0C4]/25">
                    Karnataka
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
