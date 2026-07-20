import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaPython,
} from "react-icons/fa";

import {
  SiJavascript,
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiFirebase,
  SiMysql,
  SiDjango,
  SiCplusplus,
  SiC,
} from "react-icons/si";

const languageSkills = [
  { name: "C", icon: <SiC className="text-blue-500 text-6xl" /> },
  { name: "C++", icon: <SiCplusplus className="text-blue-500 text-6xl" /> },
  {
    name: "JavaScript",
    icon: <SiJavascript className="text-yellow-400 text-6xl" />,
  },
  { name: "Python", icon: <FaPython className="text-blue-400 text-6xl" /> },
];

const frontendSkills = [
  { name: "HTML5", icon: <FaHtml5 className="text-orange-500 text-6xl" /> },
  { name: "CSS3", icon: <FaCss3Alt className="text-blue-500 text-6xl" /> },
  { name: "React", icon: <FaReact className="text-cyan-400 text-6xl" /> },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss className="text-cyan-400 text-6xl" />,
  },
];

const backendSkills = [
  { name: "Node.js", icon: <FaNodeJs className="text-green-500 text-6xl" /> },
  {
    name: "Express.js",
    icon: <SiExpress className="text-gray-200 text-6xl" />,
  },
  { name: "Django", icon: <SiDjango className="text-green-500 text-6xl" /> },
  {
    name: "MongoDB",
    icon: <SiMongodb className="text-green-500 text-6xl" />,
  },
  {
    name: "Firebase",
    icon: <SiFirebase className="text-yellow-500 text-6xl" />,
  },
  { name: "MySQL", icon: <SiMysql className="text-blue-500 text-6xl" /> },
];

const tools = [
  { name: "Git", icon: <FaGitAlt className="text-orange-500 text-6xl" /> },
  { name: "GitHub", icon: <FaGithub className="text-white text-6xl" /> },
  {
    name: "DSA",
    icon: <span className="text-purple-400 text-6xl font-bold">&lt;/&gt;</span>,
  },
];

function SkillCard({ skill }) {
  return (
    <div className="bg-[#111827] rounded-2xl p-10 flex flex-col items-center justify-center hover:scale-105 hover:shadow-xl transition duration-300">
      {skill.icon}

      <h3 className="text-white text-2xl font-semibold mt-6">
        {skill.name}
      </h3>
    </div>
  );
}

function Skills() {
  return (
    <section className="bg-[#020617] min-h-screen text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-6xl font-bold text-center">
          My <span className="text-cyan-400">Skills</span>
        </h1>

        <p className="text-center text-gray-400 mt-5 text-xl">
          Technologies, programming languages and tools that I use.
        </p>

        {/* Programming Languages */}
        <h2 className="text-cyan-400 text-5xl font-bold mt-20 mb-10">
          Programming Languages
        </h2>

        <div className="grid md:grid-cols-4 gap-8">
          {languageSkills.map((skill, index) => (
            <SkillCard key={index} skill={skill} />
          ))}
        </div>

        {/* Frontend */}
        <h2 className="text-cyan-400 text-5xl font-bold mt-20 mb-10">
          Frontend Development
        </h2>

        <div className="grid md:grid-cols-4 gap-8">
          {frontendSkills.map((skill, index) => (
            <SkillCard key={index} skill={skill} />
          ))}
        </div>

        {/* Backend */}
        <h2 className="text-cyan-400 text-5xl font-bold mt-20 mb-10">
          Backend & Database
        </h2>

        <div className="grid md:grid-cols-4 gap-8">
          {backendSkills.map((skill, index) => (
            <SkillCard key={index} skill={skill} />
          ))}
        </div>

        {/* Tools */}
        <h2 className="text-cyan-400 text-5xl font-bold mt-20 mb-10">
          Tools & Concepts
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {tools.map((skill, index) => (
            <SkillCard key={index} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;