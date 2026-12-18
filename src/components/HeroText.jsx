import { FlipWords } from "./FlipWords";
import { motion } from "motion/react";
import { profile } from "../constants";

const HeroText = () => {
  const words = ["Secure", "Modern", "Scalable"];
  const variants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div className="relative z-20 mt-24 text-center md:mt-36 md:text-left rounded-3xl bg-clip-text pointer-events-none">
      {/* desktop */}
      <div className="flex-col hidden md:flex c-space">
        <motion.h1
          className="text-4xl font-medium"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.6 }}
        >
          Hi, I&apos;m {profile.name}
        </motion.h1>
        <div className="flex flex-col items-start">
          <motion.p
            className="text-5xl font-medium text-neutral-300"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.85 }}
          >
            Cybersecurity &amp; <br />
            Full-Stack Developer
          </motion.p>

          <motion.p
            className="text-5xl font-medium mt-1"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.1 }}
          >
            Building
          </motion.p>

          <motion.div
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.35 }}
          >
            <FlipWords
              className="font-black text-white text-8xl"
              words={words}
            />
          </motion.div>

          <motion.p
            className="text-4xl font-medium text-neutral-300"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.55 }}
          >
            Web Applications
          </motion.p>

          <motion.div
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.75 }}
            className="mt-7 flex items-center gap-4 pointer-events-auto"
          >
            <a
              href="#work"
              className="px-6 py-3 rounded-full text-sm font-medium bg-gradient-to-r from-royal to-lavender text-white hover:-translate-y-0.5 transition-transform duration-200 shadow-lg"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-full text-sm font-medium border border-white/20 bg-primary/70 backdrop-blur-md text-neutral-200 hover:border-white/40 hover:text-white hover:-translate-y-0.5 transition-all duration-200"
            >
              Contact Me
            </a>
          </motion.div>
        </div>
      </div>

      {/* mobile */}
      <div className="flex flex-col space-y-5 md:hidden">
        <motion.p
          className="text-3xl font-medium"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.5 }}
        >
          Hi, I&apos;m {profile.name}
        </motion.p>
        <div>
          <motion.p
            className="text-4xl font-medium text-neutral-300"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.75 }}
          >
            Cybersecurity &amp; <br />
            Full-Stack Developer
          </motion.p>

          <motion.p
            className="text-4xl font-medium mt-1"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.0 }}
          >
            Building
          </motion.p>
          <motion.div
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.25 }}
          >
            <FlipWords
              className="font-bold text-white text-6xl"
              words={words}
            />
          </motion.div>
          <motion.p
            className="text-3xl font-black text-neutral-300"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.45 }}
          >
            Web Applications
          </motion.p>

          <motion.div
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.65 }}
            className="mt-6 flex items-center justify-center gap-3 pointer-events-auto"
          >
            <a
              href="#work"
              className="px-5 py-2.5 rounded-full text-sm font-medium bg-gradient-to-r from-royal to-lavender text-white"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-5 py-2.5 rounded-full text-sm font-medium border border-white/20 bg-primary/70 backdrop-blur-md text-neutral-200"
            >
              Contact Me
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default HeroText;

