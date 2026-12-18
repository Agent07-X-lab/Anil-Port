import { twMerge } from "tailwind-merge";
import Marquee from "../components/Marquee";
import { credentials } from "../constants";

const firstRow = credentials.slice(0, credentials.length / 2);
const secondRow = credentials.slice(credentials.length / 2);

const CredentialCard = ({ title, subtitle, badge, detail }) => {
  return (
    <figure
      className={twMerge(
        "relative h-full w-72 cursor-default overflow-hidden rounded-xl border p-4 border-gray-50/[.1] bg-gradient-to-r from-indigo to-storm hover:from-royal/40 hover:to-indigo transition-colors hover-animation"
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full bg-royal/30 border border-lavender/30 px-2.5 py-0.5 text-[11px] font-medium text-lavender">
          {badge}
        </span>
      </div>
      <figcaption className="mt-3 text-base font-semibold text-white">
        {title}
      </figcaption>
      <p className="text-xs font-medium text-neutral-400">{subtitle}</p>
      <blockquote className="mt-2 text-sm text-neutral-300">
        {detail}
      </blockquote>
    </figure>
  );
};

export default function Certifications() {
  return (
    <section className="items-start mt-25 md:mt-35 c-space">
      <h2 className="text-heading">Certifications &amp; Highlights</h2>
      <div className="relative flex flex-col items-center justify-center w-full mt-12 overflow-hidden">
        <Marquee pauseOnHover className="[--duration:25s]">
          {firstRow.map((item) => (
            <CredentialCard key={item.title} {...item} />
          ))}
        </Marquee>
        <Marquee reverse pauseOnHover className="[--duration:25s]">
          {secondRow.map((item) => (
            <CredentialCard key={item.title} {...item} />
          ))}
        </Marquee>
        <div className="absolute inset-y-0 left-0 w-1/4 pointer-events-none bg-gradient-to-r from-primary" />
        <div className="absolute inset-y-0 right-0 w-1/4 pointer-events-none bg-gradient-to-l from-primary" />
      </div>
    </section>
  );
}

