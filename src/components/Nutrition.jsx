import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Beef,
  Calculator,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Dumbbell,
  Flame,
  Mail,
  MapPin,
  Phone,
  Ruler,
  Scale,
  Target,
  UserRound,
  Wheat,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

const activityLevels = [
  {
    id: "low",
    label: "Low",
    multiplier: 1.2,
    description: "Little or no exercise",
  },
  {
    id: "light",
    label: "Light",
    multiplier: 1.375,
    description: "Exercise 1–3 days/week",
  },
  {
    id: "moderate",
    label: "Moderate",
    multiplier: 1.55,
    description: "Exercise 3–5 days/week",
  },
  {
    id: "high",
    label: "High",
    multiplier: 1.725,
    description: "Exercise 6–7 days/week",
  },
];

const goals = [
  {
    id: "cut",
    label: "Lose Fat",
    adjustment: -400,
  },
  {
    id: "maintain",
    label: "Maintain",
    adjustment: 0,
  },
  {
    id: "lean-bulk",
    label: "Lean Bulk",
    adjustment: 250,
  },
  {
    id: "bulk",
    label: "Gain Size",
    adjustment: 400,
  },
];

const STORAGE_KEY = "veer_fitness_nutrition_v1";

const getInitialData = () => {
  if (typeof window === "undefined") return null;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch {
    // Ignore storage parse errors
  }
  return null;
};

const Nutrition = () => {
  const initial = getInitialData();
  const step2Ref = useRef(null);

  // If new visitor, start with empty inputs ("" / 0)
  const [gender, setGender] = useState(initial?.gender || "male");
  const [age, setAge] = useState(initial?.age ?? "");
  const [height, setHeight] = useState(initial?.height ?? "");
  const [weight, setWeight] = useState(initial?.weight ?? "");

  const [activityId, setActivityId] = useState(initial?.activityId || "low");
  const [goalId, setGoalId] = useState(initial?.goalId || "cut");

  const [calculated, setCalculated] = useState(initial?.calculated || false);

  const [demoName, setDemoName] = useState("");
  const [demoPhone, setDemoPhone] = useState("");
  const [demoEmail, setDemoEmail] = useState("");
  const [demoDate, setDemoDate] = useState("");
  const [demoTime, setDemoTime] = useState("Morning");
  const [demoSubmitted, setDemoSubmitted] = useState(false);

  // Sync to localStorage whenever inputs change
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          gender,
          age,
          height,
          weight,
          activityId,
          goalId,
          calculated,
        })
      );
    } catch {
      // Ignore storage write errors
    }
  }, [gender, age, height, weight, activityId, goalId, calculated]);

  const selectedActivity =
    activityLevels.find((item) => item.id === activityId) ?? activityLevels[0];

  const selectedGoal = goals.find((item) => item.id === goalId) ?? goals[0];

  const results = useMemo(() => {
    const safeAge = Number(age);
    const safeHeight = Number(height);
    const safeWeight = Number(weight);

    // If values are not yet entered or 0, return all 0s
    if (
      !safeAge ||
      !safeHeight ||
      !safeWeight ||
      safeAge <= 0 ||
      safeHeight <= 0 ||
      safeWeight <= 0
    ) {
      return {
        hasData: false,
        restingCalories: 0,
        maintenanceCalories: 0,
        targetCalories: 0,
        protein: 0,
        carbs: 0,
        fats: 0,
      };
    }

    const restingCalories =
      gender === "male"
        ? 10 * safeWeight + 6.25 * safeHeight - 5 * safeAge + 5
        : 10 * safeWeight + 6.25 * safeHeight - 5 * safeAge - 161;

    const maintenanceCalories = restingCalories * selectedActivity.multiplier;
    const targetCalories = Math.max(0, maintenanceCalories + selectedGoal.adjustment);

    const protein = safeWeight * 2;
    const fats = safeWeight * 0.8;

    const proteinCalories = protein * 4;
    const fatCalories = fats * 9;

    const remainingCalories = Math.max(
      0,
      targetCalories - proteinCalories - fatCalories
    );

    const carbs = remainingCalories / 4;

    return {
      hasData: true,
      restingCalories: Math.round(restingCalories),
      maintenanceCalories: Math.round(maintenanceCalories),
      targetCalories: Math.round(targetCalories),
      protein: Math.round(protein),
      carbs: Math.round(carbs),
      fats: Math.round(fats),
    };
  }, [
    gender,
    age,
    height,
    weight,
    selectedActivity.multiplier,
    selectedGoal.adjustment,
  ]);

  const goalText =
    selectedGoal.adjustment > 0
      ? `+${selectedGoal.adjustment} calories for growth`
      : selectedGoal.adjustment < 0
        ? `${selectedGoal.adjustment} calories for fat loss`
        : "Maintain your current weight";

  const handleCalculate = () => {
    setCalculated(true);
    setTimeout(() => {
      if (step2Ref.current) {
        const navbarOffset = 90;
        const elementPosition = step2Ref.current.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - navbarOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    }, 40);
  };

  const handleDemoSubmit = (event) => {
    event.preventDefault();

    if (!demoName || !demoPhone || !demoDate) return;

    setDemoSubmitted(true);
  };

  return (
    <section
      id="nutrition"
      className="relative overflow-hidden px-5 py-20 sm:px-7 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-[1160px]">
        {/* HEADER */}
        <div className="mx-auto max-w-[820px] text-center">
          <div className="flex items-center justify-center gap-2">
            <span className="h-[6px] w-[6px] rounded-full bg-[#8C1007]" />

            <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-[#FFF0C4]/65">
              Nutrition & Gym Trial
            </p>
          </div>

          <h2 className="mt-5 text-[clamp(2.8rem,5.5vw,4.8rem)] font-black uppercase leading-[0.88] tracking-[-0.055em] text-[#FFF0C4]">
            Fuel your
            <br />
            <span className="text-[#8C1007]">progress.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-[760px] text-[15px] leading-[1.8] text-[#FFF0C4]/65">
            Calculate how much you should eat each day based on your body,
            activity and goal, then book a trial session at Veer Fitness Pro.
          </p>
        </div>

        {/* STEP 1 */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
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
          className="mx-auto mt-12 max-w-[920px] rounded-[30px] border border-[#FFF0C4]/10 bg-[#660B05] p-6 sm:p-8"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#FFF0C4]/50">
                Step 01
              </p>

              <h3 className="mt-2 text-[28px] font-black uppercase tracking-[-0.04em] text-[#FFF0C4]">
                Tell us about yourself
              </h3>

              <p className="mt-3 max-w-[560px] text-[14px] leading-[1.7] text-[#FFF0C4]/55">
                Enter your details to estimate how many calories your body needs each day.
              </p>
            </div>

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] bg-[#FFF0C4] text-[#3E0703]">
              <Calculator size={20} />
            </div>
          </div>

          {/* GENDER */}
          <div className="mt-8">
            <label className="text-[14px] font-semibold text-[#FFF0C4]/70">
              Gender
            </label>

            <div className="mt-3 grid grid-cols-2 gap-3">
              {["male", "female"].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setGender(item)}
                  className={`rounded-[15px] border px-4 py-4 text-[14px] font-semibold capitalize transition ${
                    gender === item
                      ? "border-[#FFF0C4] bg-[#FFF0C4] text-[#3E0703]"
                      : "border-[#FFF0C4]/10 bg-[#3E0703]/35 text-[#FFF0C4]/65 hover:border-[#FFF0C4]/30"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* DETAILS */}
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <InputBox
              label="Age"
              value={age}
              setValue={setAge}
              placeholder="0"
              unit="years"
              icon={Activity}
            />

            <InputBox
              label="Height"
              value={height}
              setValue={setHeight}
              placeholder="0"
              unit="cm"
              icon={Ruler}
            />

            <InputBox
              label="Weight"
              value={weight}
              setValue={setWeight}
              placeholder="0"
              unit="kg"
              icon={Scale}
            />
          </div>

          {/* ACTIVITY */}
          <div className="mt-8">
            <label className="text-[14px] font-semibold text-[#FFF0C4]/70">
              How active are you?
            </label>

            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {activityLevels.map((item) => {
                const active = activityId === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActivityId(item.id)}
                    className={`rounded-[17px] border p-4 text-left transition ${
                      active
                        ? "border-[#FFF0C4]/50 bg-[#FFF0C4]/10"
                        : "border-[#FFF0C4]/10 bg-[#3E0703]/30 hover:border-[#FFF0C4]/25"
                    }`}
                  >
                    <p className="text-[14px] font-bold text-[#FFF0C4]">
                      {item.label}
                    </p>

                    <p className="mt-2 text-[12px] leading-[1.5] text-[#FFF0C4]/50">
                      {item.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* GOAL */}
          <div className="mt-8">
            <label className="text-[14px] font-semibold text-[#FFF0C4]/70">
              What is your goal?
            </label>

            <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {goals.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setGoalId(item.id)}
                  className={`rounded-[15px] border px-4 py-4 text-[13px] font-bold transition ${
                    goalId === item.id
                      ? "border-[#8C1007] bg-[#8C1007] text-[#FFF0C4]"
                      : "border-[#FFF0C4]/10 bg-[#3E0703]/30 text-[#FFF0C4]/65 hover:border-[#FFF0C4]/25"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleCalculate}
            className="group mt-8 flex w-full items-center justify-between rounded-[16px] bg-[#FFF0C4] px-5 py-4 text-[#3E0703] transition hover:-translate-y-[2px]"
          >
            <span className="text-[13px] font-black uppercase tracking-[0.1em]">
              Calculate my nutrition
            </span>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#3E0703] text-[#FFF0C4]">
              <ArrowRight size={15} />
            </div>
          </button>
        </motion.div>

        {/* STEP 2 */}
        <motion.div
          ref={step2Ref}
          id="nutrition-step-2"
          initial={{
            opacity: 0,
            y: 20,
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
          className="mx-auto mt-5 max-w-[920px] rounded-[30px] border border-[#FFF0C4]/10 bg-[#350503] p-6 sm:p-8"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#FFF0C4]/50">
                Step 02
              </p>

              <h3 className="mt-2 text-[29px] font-black uppercase tracking-[-0.04em] text-[#FFF0C4]">
                Your daily targets
              </h3>
            </div>

            <div className="flex items-center gap-3 rounded-[16px] bg-[#8C1007] px-4 py-3">
              <Target size={17} />

              <div>
                <p className="text-[12px] font-bold text-[#FFF0C4]">
                  {selectedGoal.label}
                </p>

                <p className="text-[11px] text-[#FFF0C4]/55">{goalText}</p>
              </div>
            </div>
          </div>

          {/* CALORIES */}
          <div className="mt-8 grid gap-3 md:grid-cols-3">
            <StatCard
              label="Calories your body uses at rest"
              value={results.restingCalories}
              unit="calories/day"
            />

            <StatCard
              label="Estimated calories you burn each day"
              value={results.maintenanceCalories}
              unit="calories/day"
            />

            <div className="rounded-[20px] bg-[#8C1007] p-5">
              <p className="text-[13px] font-semibold text-[#FFF0C4]/70">
                Calories to eat each day
              </p>

              <p className="mt-3 text-[38px] font-black tracking-[-0.05em] text-[#FFF0C4]">
                {results.targetCalories}
              </p>

              <p className="mt-1 text-[11px] text-[#FFF0C4]/55">calories/day</p>
            </div>
          </div>

          {/* SIMPLE CALORIE SUMMARY */}
          <div className="mt-4 rounded-[20px] border border-[#FFF0C4]/10 bg-[#FFF0C4]/[0.035] p-5">
            <div className="grid gap-5 sm:grid-cols-3 sm:items-center">
              {/* EAT */}
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#FFF0C4]/45">
                  Eat per day
                </p>

                <div className="mt-2 flex items-end gap-1.5">
                  <span className="text-[28px] font-black tracking-[-0.04em] text-[#FFF0C4]">
                    {results.targetCalories}
                  </span>

                  <span className="mb-1 text-[11px] text-[#FFF0C4]/45">
                    cal
                  </span>
                </div>
              </div>

              {/* BURN */}
              <div className="sm:border-l sm:border-[#FFF0C4]/10 sm:pl-5">
                <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#FFF0C4]/45">
                  Estimated burn per day
                </p>

                <div className="mt-2 flex items-end gap-1.5">
                  <span className="text-[28px] font-black tracking-[-0.04em] text-[#FFF0C4]">
                    {results.maintenanceCalories}
                  </span>

                  <span className="mb-1 text-[11px] text-[#FFF0C4]/45">
                    cal
                  </span>
                </div>
              </div>

              {/* DIFFERENCE */}
              <div className="sm:border-l sm:border-[#FFF0C4]/10 sm:pl-5">
                <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#FFF0C4]/45">
                  Daily difference
                </p>

                <div className="mt-2">
                  <p className="text-[22px] font-black tracking-[-0.03em] text-[#FFF0C4]">
                    {!results.hasData
                      ? "0 calories"
                      : selectedGoal.adjustment === 0
                        ? "No difference"
                        : `${Math.abs(selectedGoal.adjustment)} calorie ${
                            selectedGoal.adjustment < 0 ? "deficit" : "surplus"
                          }`}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 border-t border-[#FFF0C4]/10 pt-4">
              <p className="text-[13px] leading-[1.7] text-[#FFF0C4]/55">
                {!results.hasData ? (
                  "Enter your age, height, and weight above to get your custom daily calorie target and macro plan."
                ) : (
                  <>
                    {selectedGoal.adjustment < 0 && (
                      <>
                        To support your{" "}
                        <strong className="text-[#FFF0C4]">fat-loss goal</strong>,
                        eat around{" "}
                        <strong className="text-[#FFF0C4]">
                          {results.targetCalories} calories
                        </strong>{" "}
                        while your body is estimated to use around{" "}
                        <strong className="text-[#FFF0C4]">
                          {results.maintenanceCalories} calories
                        </strong>{" "}
                        during a normal day.
                      </>
                    )}

                    {selectedGoal.adjustment > 0 && (
                      <>
                        To support your{" "}
                        <strong className="text-[#FFF0C4]">muscle-gain goal</strong>
                        , eat around{" "}
                        <strong className="text-[#FFF0C4]">
                          {results.targetCalories} calories
                        </strong>{" "}
                        while your body is estimated to use around{" "}
                        <strong className="text-[#FFF0C4]">
                          {results.maintenanceCalories} calories
                        </strong>{" "}
                        during a normal day.
                      </>
                    )}

                    {selectedGoal.adjustment === 0 && (
                      <>
                        To maintain your current weight, aim for around{" "}
                        <strong className="text-[#FFF0C4]">
                          {results.maintenanceCalories} calories per day
                        </strong>
                        , which is close to the amount your body is estimated to use
                        each day.
                      </>
                    )}
                  </>
                )}
              </p>
            </div>
          </div>

          {/* MACROS */}
          <div className="mt-8">
            <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#FFF0C4]/50">
              What to eat each day
            </p>

            <p className="mt-2 max-w-[700px] text-[14px] leading-[1.7] text-[#FFF0C4]/55">
              These are simple starting targets for your protein, carbohydrates
              and fats based on your body weight and calorie goal.
            </p>

            <div className="mt-5 grid gap-3 md:grid-cols-3">
              <MacroCard
                icon={Beef}
                title="Protein"
                value={results.protein}
                unit="g"
              />

              <MacroCard
                icon={Wheat}
                title="Carbohydrates"
                value={results.carbs}
                unit="g"
              />

              <MacroCard
                icon={Flame}
                title="Fats"
                value={results.fats}
                unit="g"
              />
            </div>
          </div>

          {/* EXPLANATION */}
          <div className="mt-8 rounded-[20px] border border-[#FFF0C4]/10 bg-[#FFF0C4]/[0.03] p-5">
            <p className="text-[14px] font-bold text-[#FFF0C4]">
              How we estimated your calories
            </p>

            <p className="mt-3 text-[14px] leading-[1.75] text-[#FFF0C4]/60">
              Based on your age, height, weight and gender, your body is
              estimated to use around{" "}
              <strong className="text-[#FFF0C4]">
                {results.restingCalories} calories
              </strong>{" "}
              even before daily activity.
            </p>

            <p className="mt-3 text-[14px] leading-[1.75] text-[#FFF0C4]/60">
              After including your{" "}
              <strong className="text-[#FFF0C4]">
                {selectedActivity.label.toLowerCase()} activity level
              </strong>
              , your estimated daily maintenance becomes{" "}
              <strong className="text-[#FFF0C4]">
                {results.maintenanceCalories} calories
              </strong>
              .
            </p>

            <p className="mt-3 text-[14px] leading-[1.75] text-[#FFF0C4]/60">
              For your{" "}
              <strong className="text-[#FFF0C4]">{selectedGoal.label}</strong>{" "}
              goal, we adjust this to approximately{" "}
              <strong className="text-[#FFF0C4]">
                {results.targetCalories} calories per day
              </strong>
              .
            </p>
          </div>

          {calculated && results.hasData && (
            <motion.div
              initial={{
                opacity: 0,
                y: 8,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              className="mt-5 flex items-center gap-2 rounded-[16px] bg-[#660B05] px-4 py-3"
            >
              <CheckCircle2 size={16} className="text-[#FFF0C4]" />

              <p className="text-[13px] font-semibold text-[#FFF0C4]">
                Your nutrition targets have been updated.
              </p>
            </motion.div>
          )}
        </motion.div>

        {/* STEP 3 */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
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
          className="mx-auto mt-5 max-w-[920px] overflow-hidden rounded-[30px] border border-[#FFF0C4]/10 bg-[#660B05]"
        >
          <div className="grid lg:grid-cols-[0.78fr_1.22fr]">
            {/* LEFT */}
            <div className="bg-[#8C1007] p-6 sm:p-8">
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#FFF0C4]/60">
                Step 03
              </p>

              <h3 className="mt-3 text-[30px] font-black uppercase leading-[0.95] tracking-[-0.04em] text-[#FFF0C4]">
                Try Veer
                <br />
                Fitness.
              </h3>

              <p className="mt-5 text-[14px] leading-[1.75] text-[#FFF0C4]/65">
                Book a gym demo and experience the equipment, training space and
                atmosphere before starting your membership.
              </p>

              <div className="mt-7 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin size={17} className="mt-0.5 shrink-0" />

                  <p className="text-[13px] leading-[1.6] text-[#FFF0C4]/75">
                    2nd Floor, College Road, above Reliance Digital, opposite
                    More Supermarket, Hosapete.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <Phone size={17} />

                  <p className="text-[13px] text-[#FFF0C4]/75">
                    +91 96113 82629
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <Dumbbell size={17} />

                  <p className="text-[13px] text-[#FFF0C4]/75">
                    Veer Fitness Pro · Hosapete
                  </p>
                </div>
              </div>
            </div>

            {/* BOOKING FORM */}
            <form onSubmit={handleDemoSubmit} className="p-6 sm:p-8">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#FFF0C4]/50">
                  Book your demo
                </p>

                <h4 className="mt-2 text-[23px] font-black uppercase tracking-[-0.03em] text-[#FFF0C4]">
                  Choose your visit
                </h4>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <FormInput
                  icon={UserRound}
                  label="Your name"
                  type="text"
                  placeholder="Enter your name"
                  value={demoName}
                  setValue={setDemoName}
                  required
                />

                <FormInput
                  icon={Phone}
                  label="Phone number"
                  type="tel"
                  placeholder="Enter phone number"
                  value={demoPhone}
                  setValue={setDemoPhone}
                  required
                />
              </div>

              <div className="mt-4">
                <FormInput
                  icon={Mail}
                  label="Email"
                  type="email"
                  placeholder="Your email address"
                  value={demoEmail}
                  setValue={setDemoEmail}
                />
              </div>

              <div className="mt-4">
                <label className="text-[13px] font-semibold text-[#FFF0C4]/65">
                  Preferred demo date
                </label>

                <div className="mt-2 flex items-center gap-3 rounded-[15px] border border-[#FFF0C4]/10 bg-[#3E0703]/35 px-4 py-3.5">
                  <CalendarDays size={16} className="text-[#FFF0C4]/45" />

                  <input
                    required
                    type="date"
                    value={demoDate}
                    onChange={(event) => setDemoDate(event.target.value)}
                    className="min-w-0 flex-1 bg-transparent text-[14px] text-[#FFF0C4] outline-none [color-scheme:dark]"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label className="text-[13px] font-semibold text-[#FFF0C4]/65">
                  Preferred time
                </label>

                <div className="mt-3 grid grid-cols-3 gap-2">
                  {["Morning", "Afternoon", "Evening"].map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setDemoTime(time)}
                      className={`flex items-center justify-center gap-2 rounded-[13px] border px-3 py-3 text-[12px] font-semibold transition ${
                        demoTime === time
                          ? "border-[#FFF0C4] bg-[#FFF0C4] text-[#3E0703]"
                          : "border-[#FFF0C4]/10 bg-[#3E0703]/30 text-[#FFF0C4]/60"
                      }`}
                    >
                      <Clock3 size={13} />

                      {time}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="group mt-6 flex w-full items-center justify-between rounded-[16px] bg-[#FFF0C4] px-5 py-4 text-[#3E0703]"
              >
                <div className="text-left">
                  <p className="text-[13px] font-black uppercase tracking-[0.08em]">
                    Book Gym Demo
                  </p>

                  <p className="mt-1 text-[11px] text-[#3E0703]/55">
                    Send your visit request
                  </p>
                </div>

                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>

              {demoSubmitted && (
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 8,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  className="mt-4 flex items-start gap-3 rounded-[15px] bg-[#FFF0C4]/10 p-4"
                >
                  <CheckCircle2
                    size={17}
                    className="mt-0.5 shrink-0 text-[#FFF0C4]"
                  />

                  <div>
                    <p className="text-[13px] font-semibold text-[#FFF0C4]">
                      Demo request received
                    </p>

                    <p className="mt-1 text-[12px] leading-[1.6] text-[#FFF0C4]/55">
                      Your request for {demoDate} during the{" "}
                      {demoTime.toLowerCase()} has been saved.
                    </p>
                  </div>
                </motion.div>
              )}
            </form>
          </div>
        </motion.div>

        {/* NOTE */}
        <p className="mx-auto mt-6 max-w-[850px] text-center text-[13px] leading-[1.75] text-[#FFF0C4]/45">
          Nutrition calculations are estimates and should be used as a starting
          point. Track your progress and adjust gradually based on results and
          recovery.
        </p>
      </div>
    </section>
  );
};

const InputBox = ({
  label,
  value,
  setValue,
  placeholder = "0",
  unit,
  icon: Icon,
}) => {
  return (
    <div>
      <label className="text-[13px] font-semibold text-[#FFF0C4]/60">
        {label}
      </label>

      <div className="mt-2 flex items-center gap-3 rounded-[15px] border border-[#FFF0C4]/10 bg-[#3E0703]/40 px-4 py-3.5 transition focus-within:border-[#FFF0C4]/30">
        <Icon size={15} className="shrink-0 text-[#FFF0C4]/40" />

        <input
          type="number"
          min="0"
          placeholder={placeholder}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          className="min-w-0 flex-1 bg-transparent text-[17px] font-bold text-[#FFF0C4] outline-none placeholder:text-[#FFF0C4]/25"
        />

        <span className="text-[11px] text-[#FFF0C4]/40">{unit}</span>
      </div>
    </div>
  );
};

const StatCard = ({ label, value, unit }) => {
  return (
    <div className="rounded-[20px] border border-[#FFF0C4]/10 bg-[#FFF0C4]/[0.035] p-5">
      <p className="min-h-[42px] text-[13px] font-semibold leading-[1.5] text-[#FFF0C4]/60">
        {label}
      </p>

      <p className="mt-3 text-[38px] font-black tracking-[-0.05em] text-[#FFF0C4]">
        {value}
      </p>

      <p className="mt-1 text-[11px] text-[#FFF0C4]/40">{unit}</p>
    </div>
  );
};

const MacroCard = ({ icon: Icon, title, value, unit }) => {
  return (
    <div className="rounded-[20px] border border-[#FFF0C4]/10 bg-[#660B05] p-5">
      <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#FFF0C4]/10 text-[#FFF0C4]">
        <Icon size={16} />
      </div>

      <p className="mt-5 text-[13px] font-semibold text-[#FFF0C4]/55">
        {title}
      </p>

      <div className="mt-2 flex items-end gap-1.5">
        <span className="text-[34px] font-black tracking-[-0.045em] text-[#FFF0C4]">
          {value}
        </span>

        <span className="mb-1.5 text-[12px] text-[#FFF0C4]/45">{unit}</span>
      </div>
    </div>
  );
};

const FormInput = ({
  icon: Icon,
  label,
  type,
  placeholder,
  value,
  setValue,
  required = false,
}) => {
  return (
    <div>
      <label className="text-[13px] font-semibold text-[#FFF0C4]/65">
        {label}
      </label>

      <div className="mt-2 flex items-center gap-3 rounded-[15px] border border-[#FFF0C4]/10 bg-[#3E0703]/35 px-4 py-3.5 transition focus-within:border-[#FFF0C4]/30">
        <Icon size={16} className="shrink-0 text-[#FFF0C4]/45" />

        <input
          required={required}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          className="min-w-0 flex-1 bg-transparent text-[14px] text-[#FFF0C4] outline-none placeholder:text-[#FFF0C4]/30"
        />
      </div>
    </div>
  );
};

export default Nutrition;
