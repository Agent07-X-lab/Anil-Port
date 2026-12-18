import { mySocials, profile } from "../constants";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="flex flex-wrap items-center justify-between gap-5 pb-6 pt-4 text-sm text-neutral-400 c-space">
      <div className="mb-2 bg-gradient-to-r from-transparent via-neutral-700 to-transparent h-[1px] w-full" />
      <div className="flex items-center gap-3">
        <span>{profile.location}</span>
        <span>|</span>
        <a
          href={profile.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition-colors"
        >
          Resume
        </a>
      </div>
      <div className="flex items-center gap-4">
        {mySocials.map((social) => (
          <a
            href={social.href}
            key={social.name}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.name}
            className="hover:-translate-y-0.5 transition-transform"
          >
            <img src={social.icon} className="w-5 h-5" alt={social.name} />
          </a>
        ))}
      </div>
      <p>
        © {currentYear} {profile.name}. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;

