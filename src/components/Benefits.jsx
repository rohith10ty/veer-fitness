import { motion } from "framer-motion";
import {
  BadgeCheck,
  Dumbbell,
  Gauge,
  HeartPulse,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";

const benefits = [
  {
    number: "01",
    title: "Structured Training",
    text: "Follow focused training plans built around progressive overload, consistency and measurable progress.",
    icon: Gauge,
  },
  {
    number: "02",
    title: "Strength Equipment",
    text: "Train with a strength-focused setup designed for compound lifts, hypertrophy work and progressive training.",
    icon: Dumbbell,
  },
  {
    number: "03",
    title: "Progress Focus",
    text: "Track your training, improve your technique and gradually increase performance without rushing the process.",
    icon: Sparkles,
  },
  {
    number: "04",
    title: "Training Guidance",
    text: "Get support with exercise selection, workout structure and gym confidence when you need it.",
    icon: UsersRound,
  },
  {
    number: "05",
    title: "Recovery Matters",
    text: "Better training comes from balancing hard sessions with recovery, mobility and proper nutrition.",
    icon: HeartPulse,
  },
  {
    number: "06",
    title: "Consistent Environment",
    text: "A focused training space can help make regular workouts easier to maintain and progress easier to track.",
    icon: ShieldCheck,
  },
];

const Benefits = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden px-5 py-24 sm:px-7 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-[1220px]">
        {/* HEADER */}

        <div className="grid gap-8 lg:grid-cols-[1fr_390px] lg:items-end">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-[6px] w-[6px] rounded-full bg-[#8C1007]" />

              <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-[#FFF0C4]/65">
                Why Veer Fitness
              </p>
            </div>

            <h2 className="mt-5 max-w-[760px] text-[clamp(3rem,6vw,5.2rem)] font-black uppercase leading-[0.88] tracking-[-0.055em] text-[#FFF0C4]">
              Built for
              <br />
              <span className="text-[#8C1007]">progress.</span>
            </h2>
          </div>

          <p className="text-[16px] leading-[1.8] text-[#FFF0C4]/65">
            Veer Fitness Pro is designed around strength training, consistency
            and a focused gym experience in Hosapete.
          </p>
        </div>

        {/* MAIN GRID */}

        <div className="mt-12 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          {/* BRAND BLOCK */}

          <motion.div
            initial={{
              opacity: 0,
              y: 18,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
            }}
            className="relative overflow-hidden rounded-[30px] border border-[#FFF0C4]/10 bg-[#8C1007] p-7 sm:p-8"
          >
            <div className="pointer-events-none absolute -bottom-14 -right-10 text-[190px] font-black leading-none text-[#3E0703]/15">
              VF
            </div>

            <div className="relative flex min-h-[470px] flex-col justify-between">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-[15px] bg-[#FFF0C4] text-[#3E0703]">
                  <BadgeCheck size={20} />
                </div>

                <h3 className="mt-7 max-w-[420px] text-[38px] font-black uppercase leading-[0.92] tracking-[-0.05em] text-[#FFF0C4] sm:text-[44px]">
                  Train with
                  <br />
                  intent.
                </h3>

                <p className="mt-5 max-w-[440px] text-[15px] leading-[1.8] text-[#FFF0C4]/70">
                  Good results come from repeating the basics well: train with
                  purpose, recover properly and stay consistent long enough to
                  see progress.
                </p>
              </div>

              <div>
                <div className="mx-auto flex h-[170px] w-[170px] items-center justify-center rounded-full border border-[#FFF0C4]/15 bg-[#3E0703]/20 sm:mx-0">
                  <img
                    src="/images/veer-logo.png"
                    alt="Veer Fitness Pro"
                    className="w-[112px]"
                  />
                </div>

                <div className="mt-6 border-t border-[#FFF0C4]/15 pt-5">
                  <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#FFF0C4]">
                    Veer Fitness Pro
                  </p>

                  <p className="mt-2 text-[13px] leading-[1.6] text-[#FFF0C4]/60">
                    College Road · Hosapete · Karnataka
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* BENEFIT LIST */}

          <div className="grid gap-3">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <motion.article
                  key={benefit.number}
                  initial={{
                    opacity: 0,
                    x: 15,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.045,
                  }}
                  className="group rounded-[23px] border border-[#FFF0C4]/10 bg-[#350503] p-5 transition duration-300 hover:border-[#8C1007]/50 hover:bg-[#460704]"
                >
                  <div className="grid gap-4 sm:grid-cols-[55px_1fr_auto] sm:items-center">
                    <div>
                      <span className="text-[11px] font-bold tracking-[0.15em] text-[#8C1007]">
                        {benefit.number}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-[17px] font-bold uppercase tracking-[-0.02em] text-[#FFF0C4]">
                        {benefit.title}
                      </h3>

                      <p className="mt-2 max-w-[650px] text-[13px] leading-[1.7] text-[#FFF0C4]/55">
                        {benefit.text}
                      </p>
                    </div>

                    <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#FFF0C4]/[0.06] text-[#FFF0C4] transition duration-300 group-hover:bg-[#8C1007]">
                      <Icon size={17} />
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
