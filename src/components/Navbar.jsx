import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Programs", href: "#programs" },
  { label: "Schedule", href: "#schedule" },
  { label: "Nutrition", href: "#nutrition" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4 lg:px-7">
        <motion.nav
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className={`mx-auto flex h-[72px] max-w-[1440px] items-center justify-between rounded-[22px] border px-4 transition-all duration-500 sm:px-5 lg:h-[78px] lg:px-6 ${
            scrolled
              ? "border-[#FFF0C4]/10 bg-[#260402]/90 shadow-[0_18px_60px_rgba(0,0,0,0.25)] backdrop-blur-2xl"
              : "border-[#FFF0C4]/10 bg-[#260402]/60 backdrop-blur-xl"
          }`}
        >
          {/* LOGO */}

          <a
            href="#home"
            className="flex shrink-0 items-center gap-3"
            onClick={handleLinkClick}
          >
            <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-[#FFF0C4]/15 bg-[#FFF0C4] lg:h-12 lg:w-12">
              <img
                src="/images/veer-logo.png"
                alt="Veer Fitness Pro"
                className="h-full w-full object-contain"
              />
            </div>

            <div className="hidden sm:block">
              <p className="text-[15px] font-extrabold uppercase leading-none tracking-[-0.02em] text-[#FFF0C4] lg:text-[17px]">
                Veer Fitness
              </p>

              <p className="mt-1.5 text-[8px] font-semibold uppercase tracking-[0.32em] text-[#8C1007]">
                Pro · Hosapete
              </p>
            </div>
          </a>

          {/* DESKTOP LINKS */}

          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="group relative rounded-full px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#FFF0C4]/65 transition-colors duration-300 hover:text-[#FFF0C4]"
              >
                {link.label}

                <span className="absolute bottom-1.5 left-1/2 h-[2px] w-0 -translate-x-1/2 rounded-full bg-[#8C1007] transition-all duration-300 group-hover:w-5" />
              </a>
            ))}
          </div>

          {/* RIGHT */}

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden h-11 items-center gap-2 rounded-[14px] bg-[#8C1007] px-5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#FFF0C4] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#A4160C] sm:flex"
            >
              Join Veer
              <ArrowUpRight size={14} />
            </a>

            <button
              onClick={() => setMenuOpen((value) => !value)}
              aria-label="Toggle navigation"
              className="flex h-11 w-11 items-center justify-center rounded-[14px] border border-[#FFF0C4]/10 bg-[#FFF0C4]/[0.05] text-[#FFF0C4] transition hover:bg-[#FFF0C4]/10 lg:hidden"
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </motion.nav>
      </header>

      {/* MOBILE MENU */}

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-[#260402]/70 px-3 pt-[96px] backdrop-blur-xl lg:hidden"
          >
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="mx-auto overflow-hidden rounded-[26px] border border-[#FFF0C4]/10 bg-[#3E0703] p-3 shadow-2xl"
            >
              {navLinks.map((link, index) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`flex items-center justify-between rounded-[18px] px-5 py-4 transition-colors hover:bg-[#FFF0C4]/[0.06] ${
                    index !== navLinks.length - 1
                      ? "border-b border-[#FFF0C4]/[0.06]"
                      : ""
                  }`}
                >
                  <span className="text-[14px] font-semibold text-[#FFF0C4]">
                    {link.label}
                  </span>

                  <span className="text-[10px] text-[#FFF0C4]/30">
                    0{index + 1}
                  </span>
                </a>
              ))}

              <a
                href="#contact"
                onClick={handleLinkClick}
                className="mt-3 flex h-14 items-center justify-between rounded-[18px] bg-[#8C1007] px-5 text-[#FFF0C4]"
              >
                <span className="text-[12px] font-bold uppercase tracking-[0.12em]">
                  Join Veer Fitness
                </span>

                <ArrowUpRight size={17} />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
