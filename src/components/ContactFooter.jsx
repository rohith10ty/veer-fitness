import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Camera,
  Dumbbell,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const ContactFooter = () => {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden px-5 pb-6 pt-24 sm:px-7 lg:px-8 lg:pt-28"
    >
      <div className="mx-auto max-w-[1220px]">
        {/* CTA */}

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[32px] border border-[#FFF0C4]/10 bg-[#8C1007] p-7 sm:p-9 lg:p-10"
        >
          <div className="pointer-events-none absolute -bottom-20 -right-6 text-[230px] font-black leading-none tracking-[-0.08em] text-[#3E0703]/15">
            VF
          </div>

          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#FFF0C4]/60">
                Start Your Journey
              </p>

              <h2 className="mt-4 max-w-[760px] text-[clamp(3rem,6vw,5.4rem)] font-black uppercase leading-[0.88] tracking-[-0.055em] text-[#FFF0C4]">
                Ready to
                <br />
                train?
              </h2>

              <p className="mt-5 max-w-[620px] text-[15px] leading-[1.8] text-[#FFF0C4]/70">
                Visit Veer Fitness Pro in Hosapete, explore the training space
                and start building a more consistent fitness routine.
              </p>
            </div>

            <a
              href="tel:+919611382629"
              className="group flex min-w-[210px] items-center justify-between rounded-[18px] bg-[#FFF0C4] px-5 py-4 text-[#3E0703] transition hover:-translate-y-1"
            >
              <div>
                <p className="text-[12px] font-black uppercase tracking-[0.1em]">
                  Call Veer Fitness
                </p>

                <p className="mt-1 text-[11px] text-[#3E0703]/55">
                  +91 96113 82629
                </p>
              </div>

              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>
        </motion.section>

        {/* CONTACT DETAILS */}

        <div className="mt-5 grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
          {/* LOCATION */}

          <section className="rounded-[28px] border border-[#FFF0C4]/10 bg-[#350503] p-6 sm:p-7">
            <div className="flex items-start justify-between gap-5">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#FFF0C4]/50">
                  Find Us
                </p>

                <h3 className="mt-2 text-[28px] font-black uppercase tracking-[-0.04em] text-[#FFF0C4]">
                  Veer Fitness Pro
                </h3>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#FFF0C4]/[0.06]">
                <MapPin size={17} />
              </div>
            </div>

            <p className="mt-6 max-w-[560px] text-[14px] leading-[1.75] text-[#FFF0C4]/60">
              2nd Floor, Veer Fitness Pro, College Road, above Reliance Digital,
              opposite More Supermarket, Basaveshwara Extension, Hosapete,
              Karnataka 583201.
            </p>

            <div className="mt-6 space-y-3">
              <a
                href="tel:+919611382629"
                className="flex items-center gap-3 rounded-[16px] border border-[#FFF0C4]/10 bg-[#FFF0C4]/[0.03] p-4"
              >
                <Phone size={16} className="text-[#8C1007]" />

                <div>
                  <p className="text-[11px] text-[#FFF0C4]/45">Phone</p>

                  <p className="mt-1 text-[13px] font-semibold text-[#FFF0C4]">
                    +91 96113 82629
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3 rounded-[16px] border border-[#FFF0C4]/10 bg-[#FFF0C4]/[0.03] p-4">
                <Dumbbell size={16} className="text-[#8C1007]" />

                <div>
                  <p className="text-[11px] text-[#FFF0C4]/45">Facility</p>

                  <p className="mt-1 text-[13px] font-semibold text-[#FFF0C4]">
                    Fitness Center · Gym · Personal Training
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* LINKS */}

          <section className="rounded-[28px] border border-[#FFF0C4]/10 bg-[#660B05] p-6 sm:p-7">
            <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#FFF0C4]/50">
              Explore
            </p>

            <div className="mt-5 grid grid-cols-2 gap-x-8 gap-y-4">
              {[
                ["Home", "#home"],
                ["Programs", "#programs"],
                ["Schedule", "#schedule"],
                ["Nutrition", "#nutrition"],
                ["Why Veer", "#about"],
                ["Reviews", "#reviews"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="group flex items-center justify-between border-b border-[#FFF0C4]/10 pb-3 text-[13px] font-semibold text-[#FFF0C4]/70 transition hover:text-[#FFF0C4]"
                >
                  {label}

                  <ArrowUpRight
                    size={13}
                    className="text-[#8C1007] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </a>
              ))}
            </div>

            <div className="mt-8 border-t border-[#FFF0C4]/10 pt-6">
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#FFF0C4]/50">
                Social
              </p>

              <div className="mt-4 flex gap-3">
                <button
                  type="button"
                  className="flex h-11 w-11 items-center justify-center rounded-[14px] border border-[#FFF0C4]/10 bg-[#FFF0C4]/[0.03] text-[#FFF0C4]"
                  aria-label="Instagram"
                >
                  <Camera size={16} />
                </button>

                <button
                  type="button"
                  className="flex h-11 w-11 items-center justify-center rounded-[14px] border border-[#FFF0C4]/10 bg-[#FFF0C4]/[0.03] text-[#FFF0C4]"
                  aria-label="Email"
                >
                  <Mail size={16} />
                </button>
              </div>

              <p className="mt-4 text-[12px] leading-[1.65] text-[#FFF0C4]/45">
                Official social links can be added here once the verified Veer
                Fitness handles are available.
              </p>
            </div>
          </section>
        </div>

        {/* BOTTOM */}

        <div className="mt-5 rounded-[24px] border border-[#FFF0C4]/10 bg-[#280402] px-5 py-5 sm:px-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-[#FFF0C4]">
                <img
                  src="/images/veer-logo.png"
                  alt="Veer Fitness Pro"
                  className="h-full w-full object-contain"
                />
              </div>

              <div>
                <p className="text-[14px] font-black uppercase text-[#FFF0C4]">
                  Veer Fitness
                </p>

                <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-[#8C1007]">
                  Pro · Hosapete
                </p>
              </div>
            </div>

            <p className="text-[11px] text-[#FFF0C4]/35">
              © 2026 Veer Fitness Pro. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default ContactFooter;
