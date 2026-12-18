import { useEffect } from "react";
import { motion } from "motion/react";

const ProjectDetails = ({
  title,
  description,
  subDescription,
  image,
  tags,
  href,
  github,
  closeModal,
}) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeModal]);

  return (
    <div
      onClick={closeModal}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center w-full h-full p-4 overflow-y-auto backdrop-blur-sm bg-black/60"
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-2xl w-full border shadow-sm rounded-2xl bg-gradient-to-l from-midnight to-navy border-white/10 overflow-hidden"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <button
          type="button"
          onClick={closeModal}
          aria-label="Close modal"
          className="absolute p-2 rounded-sm top-4 right-4 bg-midnight/90 hover:bg-storm cursor-pointer"
        >
          <img src="/assets/close.svg" alt="" className="w-6 h-6" />
        </button>
        <img src={image} alt={title} className="w-full rounded-t-2xl object-cover max-h-80" />
        <div className="p-6">
          <h5 className="mb-2 text-2xl font-bold text-white">{title}</h5>
          <p className="mb-3 font-medium text-lavender">{description}</p>
          {subDescription.map((subDesc, index) => (
            <p key={index} className="mb-3 font-normal text-neutral-300">
              {subDesc}
            </p>
          ))}
          <div className="flex flex-wrap items-center justify-between gap-4 mt-5 pt-4 border-t border-white/10">
            <div className="flex flex-wrap items-center gap-3">
              {tags.map((tag) =>
                tag.path ? (
                  <img
                    key={tag.id}
                    src={tag.path}
                    alt={tag.name}
                    title={tag.name}
                    className="rounded-lg size-9 hover-animation"
                  />
                ) : (
                  <span
                    key={tag.id}
                    className="px-2.5 py-1 text-xs rounded-md bg-storm text-neutral-200 border border-white/10"
                  >
                    {tag.name}
                  </span>
                )
              )}
            </div>
            <div className="flex items-center gap-4">
              {github && (
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-300 hover:text-white cursor-pointer hover-animation"
                >
                  GitHub
                  <img src="/assets/arrow-up.svg" alt="" className="size-4" />
                </a>
              )}
              {href && (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-white cursor-pointer hover-animation"
                >
                  View Project
                  <img src="/assets/arrow-up.svg" alt="" className="size-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProjectDetails;

