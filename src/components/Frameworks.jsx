import { OrbitingCircles } from "./OrbitingCircles";

export function Frameworks() {
  const skills = [
    "react",
    "nodejs",
    "express",
    "javascript",
    "typescript",
    "html5",
    "tailwindcss",
    "mongodb",
    "mysql",
    "docker",
    "git",
    "github",
    "cplusplus",
    "java",
    "vscode",
    "vercel",
  ];

  const reversedSkills = [...skills].reverse();

  return (
    <div className="relative flex h-[15rem] w-full flex-col items-center justify-center">
      <OrbitingCircles iconSize={40}>
        {skills.map((skill, index) => (
          <Icon key={`${skill}-${index}`} src={`/assets/logos/${skill}.svg`} alt={skill} />
        ))}
      </OrbitingCircles>
      <OrbitingCircles iconSize={25} radius={100} reverse speed={2}>
        {reversedSkills.map((skill, index) => (
          <Icon key={`${skill}-rev-${index}`} src={`/assets/logos/${skill}.svg`} alt={skill} />
        ))}
      </OrbitingCircles>
    </div>
  );
}

const Icon = ({ src, alt }) => (
  <img src={src} alt={alt} className="duration-200 rounded-sm hover:scale-110" />
);

