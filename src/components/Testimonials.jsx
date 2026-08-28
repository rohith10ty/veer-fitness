import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BadgeCheck,
  Dumbbell,
  MapPin,
  Quote,
  Star,
  TrendingUp,
  UsersRound,
} from "lucide-react";

const reviewHighlights = [
  {
    number: "01",
    title: "Training Environment",
    text: "A dedicated fitness facility in Hosapete built around regular training, strength work and consistency.",
    icon: Dumbbell,
  },
  {
    number: "02",
    title: "Local Fitness Community",
    text: "A growing training community with members working towards strength, fitness and physique goals.",
    icon: UsersRound,
  },
  {
    number: "03",
    title: "Progress Focused",
    text: "An environment designed to help members stay consistent, improve performance and keep progressing.",
    icon: TrendingUp,
  },
];

const Testimonials = () => {
  return (
    <section
      id="reviews"
      className="relative overflow-hidden px-5 py-24 sm:px-7 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-[1220px]">
        {/* TOP */}

        <div className="grid gap-8 lg:grid-cols-[1fr_390px] lg:items-end">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-[6px] w-[6px] rounded-full bg-[#8C1007]" />

              <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-[#FFF0C4]/65">
                Member Experience
              </p>
            </div>

            <h2 className="mt-5 text-[clamp(3rem,6vw,5.3rem)] font-black uppercase leading-[0.88] tracking-[-0.055em] text-[#FFF0C4]">
              Built on
              <br />
              <span className="text-[#8C1007]">consistency.</span>
            </h2>
          </div>

          <p className="max-w-[390px] text-[16px] leading-[1.8] text-[#FFF0C4]/65">
            A focused training space for people who want to show up, train
            consistently and keep moving forward.
          </p>
        </div>

        {/* MAIN REVIEW AREA */}

        <div className="mt-12 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          {/* RATING CARD */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-[30px] border border-[#FFF0C4]/10 bg-[#660B05] p-7 sm:p-9"
          >
            {/* BACKGROUND NUMBER */}

            <div className="pointer-events-none absolute -right-5 -top-12 text-[230px] font-black leading-none tracking-[-0.08em] text-[#FFF0C4]/[0.025]">
              4.9
            </div>

            <div className="relative">
              <div className="flex items-start justify-between gap-5">
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#FFF0C4]/45">
                    Google Rating
                  </p>

                  <div className="mt-4 flex items-end gap-4">
                    <span className="text-[82px] font-black leading-none tracking-[-0.07em] text-[#FFF0C4] sm:text-[100px]">
                      4.9
                    </span>

                    <div className="mb-2">
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            size={16}
                            fill="currentColor"
                            className="text-[#FFF0C4]"
                          />
                        ))}
                      </div>

                      <p className="mt-2 text-[13px] text-[#FFF0C4]/50">
                        112+ Google reviews
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] bg-[#FFF0C4] text-[#3E0703]">
                  <BadgeCheck size={20} />
                </div>
              </div>

              <div className="mt-9 border-t border-[#FFF0C4]/10 pt-7">
                <Quote size={25} className="text-[#FFF0C4]/30" />

                <h3 className="mt-5 max-w-[620px] text-[27px] font-black uppercase leading-[1.05] tracking-[-0.04em] text-[#FFF0C4] sm:text-[34px]">
                  Your results are built one session at a time.
                </h3>

                <p className="mt-5 max-w-[620px] text-[15px] leading-[1.8] text-[#FFF0C4]/60">
                  Veer Fitness Pro provides a dedicated training environment for
                  members in Hosapete who want to build better habits, improve
                  strength and stay consistent with their fitness journey.
                </p>
              </div>

              {/* LOCATION */}

              <div className="mt-8 flex flex-col gap-4 rounded-[19px] bg-[#3E0703]/35 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#FFF0C4]/10">
                    <MapPin size={16} />
                  </div>

                  <div>
                    <p className="text-[13px] font-bold text-[#FFF0C4]">
                      Veer Fitness Pro
                    </p>

                    <p className="mt-1 text-[12px] text-[#FFF0C4]/45">
                      College Road · Hosapete
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.1em] text-[#FFF0C4]/60">
                  Google Reviews
                  <ArrowUpRight size={14} />
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT */}

          <div className="grid gap-3">
            {reviewHighlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.number}
                  initial={{
                    opacity: 0,
                    x: 15,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.07,
                  }}
                  className="group flex min-h-[165px] flex-col justify-between rounded-[24px] border border-[#FFF0C4]/10 bg-[#350503] p-6 transition duration-300 hover:border-[#8C1007]/60 hover:bg-[#460704]"
                >
                  <div className="flex items-start justify-between gap-5">
                    <span className="text-[11px] font-bold tracking-[0.15em] text-[#8C1007]">
                      {item.number}
                    </span>

                    <div className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-[#FFF0C4]/[0.06] text-[#FFF0C4] transition duration-300 group-hover:bg-[#8C1007]">
                      <Icon size={16} />
                    </div>
                  </div>

                  <div className="mt-6">
                    <h3 className="text-[17px] font-bold uppercase tracking-[-0.02em] text-[#FFF0C4]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-[13px] leading-[1.7] text-[#FFF0C4]/55">
                      {item.text}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* BOTTOM STRIP */}

        <div className="mt-4 grid overflow-hidden rounded-[24px] border border-[#FFF0C4]/10 sm:grid-cols-3">
          <div className="p-6 sm:border-r sm:border-[#FFF0C4]/10">
            <p className="text-[30px] font-black tracking-[-0.05em] text-[#FFF0C4]">
              4.9
            </p>

            <p className="mt-1 text-[12px] uppercase tracking-[0.12em] text-[#FFF0C4]/40">
              Google rating
            </p>
          </div>

          <div className="border-t border-[#FFF0C4]/10 p-6 sm:border-r sm:border-t-0">
            <p className="text-[30px] font-black tracking-[-0.05em] text-[#FFF0C4]">
              112+
            </p>

            <p className="mt-1 text-[12px] uppercase tracking-[0.12em] text-[#FFF0C4]/40">
              Google reviews
            </p>
          </div>

          <div className="border-t border-[#FFF0C4]/10 p-6 sm:border-t-0">
            <p className="text-[30px] font-black tracking-[-0.05em] text-[#FFF0C4]">
              PRO
            </p>

            <p className="mt-1 text-[12px] uppercase tracking-[0.12em] text-[#FFF0C4]/40">
              Strength facility
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
