import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarDays,
  Dumbbell,
  Flame,
  Moon,
  Timer,
} from "lucide-react";

const schedule = [
  {
    day: "Monday",
    code: "01",
    focus: "Push",
    title: "Chest + Shoulders",
    details: "Bench press, incline work, overhead press and triceps volume.",
    duration: "70–85 min",
    icon: Dumbbell,
  },
  {
    day: "Tuesday",
    code: "02",
    focus: "Pull",
    title: "Back + Biceps",
    details: "Rows, pulldowns, rear-delt work and controlled biceps volume.",
    duration: "70–85 min",
    icon: Flame,
  },
  {
    day: "Wednesday",
    code: "03",
    focus: "Legs",
    title: "Quads + Hamstrings",
    details: "Squats, leg press, RDLs, extensions and hamstring work.",
    duration: "75–90 min",
    icon: Dumbbell,
  },
  {
    day: "Thursday",
    code: "04",
    focus: "Recovery",
    title: "Mobility + Rest",
    details: "Light movement, stretching and recovery-focused activity.",
    duration: "30–40 min",
    icon: Moon,
  },
  {
    day: "Friday",
    code: "05",
    focus: "Upper",
    title: "Heavy Upper Body",
    details: "Compound pressing and pulling with moderate accessory work.",
    duration: "70–85 min",
    icon: Flame,
  },
  {
    day: "Saturday",
    code: "06",
    focus: "Lower",
    title: "Legs + Core",
    details: "Lower-body strength work with calf and core training.",
    duration: "70–85 min",
    icon: Dumbbell,
  },
  {
    day: "Sunday",
    code: "07",
    focus: "Reset",
    title: "Full Rest",
    details: "Complete recovery, hydration and preparation for the next week.",
    duration: "Recovery",
    icon: Moon,
  },
];

const Schedule = () => {
  return (
    <section
      id="schedule"
      className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-[1220px]">
        {/* HEADER */}

        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-[8px] font-semibold uppercase tracking-[0.24em] text-[#FFF0C4]/45">
              Weekly Structure
            </p>

            <h2 className="mt-3 max-w-[760px] text-[clamp(2.4rem,5vw,4.7rem)] font-black uppercase leading-[0.9] tracking-[-0.055em] text-[#FFF0C4]">
              Train hard.
              <br />
              <span className="text-[#8C1007]">Recover right.</span>
            </h2>
          </div>

          <div className="max-w-[350px] rounded-[20px] border border-[#FFF0C4]/10 bg-[#FFF0C4]/[0.03] p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-[#8C1007] text-[#FFF0C4]">
                <CalendarDays size={16} />
              </div>

              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#FFF0C4]">
                  Weekly split
                </p>

                <p className="mt-1 text-[8px] leading-[13px] text-[#FFF0C4]/40">
                  5 training days + recovery
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SCHEDULE */}

        <div className="mt-12 overflow-hidden rounded-[28px] border border-[#FFF0C4]/10 bg-[#350503]">
          {schedule.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.day}
                initial={{
                  opacity: 0,
                  y: 12,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.035,
                }}
                className={`group grid gap-4 px-5 py-5 transition duration-300 hover:bg-[#460704] sm:grid-cols-[80px_120px_1fr_auto] sm:items-center sm:px-6 ${
                  index !== schedule.length - 1
                    ? "border-b border-[#FFF0C4]/[0.07]"
                    : ""
                }`}
              >
                {/* NUMBER */}

                <div className="flex items-center gap-3">
                  <span className="text-[8px] font-semibold tracking-[0.16em] text-[#FFF0C4]/25">
                    {item.code}
                  </span>

                  <div className="flex h-9 w-9 items-center justify-center rounded-[12px] bg-[#FFF0C4]/[0.05] text-[#FFF0C4]/70">
                    <Icon size={14} />
                  </div>
                </div>

                {/* DAY */}

                <div>
                  <p className="text-[7px] uppercase tracking-[0.16em] text-[#FFF0C4]/30">
                    {item.focus}
                  </p>

                  <p className="mt-1 text-[12px] font-semibold text-[#FFF0C4]">
                    {item.day}
                  </p>
                </div>

                {/* WORKOUT */}

                <div>
                  <h3 className="text-[15px] font-bold tracking-[-0.02em] text-[#FFF0C4]">
                    {item.title}
                  </h3>

                  <p className="mt-1 max-w-[550px] text-[9px] leading-[15px] text-[#FFF0C4]/40">
                    {item.details}
                  </p>
                </div>

                {/* TIME */}

                <div className="flex items-center justify-between gap-5 sm:justify-end">
                  <div className="flex items-center gap-2 rounded-full bg-[#FFF0C4]/[0.05] px-3 py-2">
                    <Timer size={11} className="text-[#FFF0C4]/45" />

                    <span className="whitespace-nowrap text-[7px] font-medium text-[#FFF0C4]/45">
                      {item.duration}
                    </span>
                  </div>

                  <ArrowUpRight
                    size={14}
                    className="text-[#8C1007] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* BOTTOM NOTE */}

        <div className="mt-5 flex flex-col gap-3 rounded-[20px] border border-[#FFF0C4]/10 bg-[#660B05] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#FFF0C4]">
              Adjust to your recovery
            </p>

            <p className="mt-1 text-[8px] leading-[13px] text-[#FFF0C4]/40">
              Training volume and rest days should be adjusted based on
              experience, recovery and performance.
            </p>
          </div>

          <a
            href="#nutrition"
            className="flex items-center gap-2 text-[8px] font-bold uppercase tracking-[0.14em] text-[#FFF0C4]"
          >
            Next: Nutrition
            <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Schedule;
