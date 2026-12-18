import { useState } from "react";
import { motion } from "motion/react";
import { profile } from "../constants";

function Navigation({ onNavigate }) {
  const links = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <ul className="nav-ul">
      {links.map((item) => (
        <li key={item.href} className="nav-li">
          <a
            className="nav-link"
            href={item.href}
            onClick={() => onNavigate?.()}
          >
            {item.label}
          </a>
        </li>
      ))}
      <li className="nav-li">
        <a
          className="nav-link text-lavender hover:text-white"
          href={profile.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => onNavigate?.()}
        >
          Resume
        </a>
      </li>
    </ul>
  );
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 z-30 w-full backdrop-blur-lg bg-primary/40 border-b border-white/5">
      <div className="mx-auto c-space max-w-7xl">
        <div className="flex items-center justify-between py-3">
          <a
            href="#home"
            className="text-xl font-bold transition-colors text-neutral-300 hover:text-white"
          >
            {profile.name}
          </a>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="flex cursor-pointer text-neutral-400 hover:text-white focus:outline-none sm:hidden"
          >
            <img
              src={isOpen ? "/assets/close.svg" : "/assets/menu.svg"}
              alt=""
              className="w-6 h-6"
            />
          </button>
          <nav aria-label="Primary Navigation" className="hidden sm:flex">
            <Navigation />
          </nav>
        </div>
      </div>
      {isOpen && (
        <motion.div
          className="block overflow-hidden text-center sm:hidden"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ maxHeight: "100vh" }}
          transition={{ duration: 0.35 }}
        >
          <nav aria-label="Mobile Navigation" className="pb-5">
            <Navigation onNavigate={() => setIsOpen(false)} />
          </nav>
        </motion.div>
      )}
    </header>
  );
};

export default Navbar;

