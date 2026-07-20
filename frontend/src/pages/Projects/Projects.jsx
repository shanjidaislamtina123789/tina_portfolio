import { useEffect, useState } from "react";
import ProjectCard from "../../components/ProjectCard";
import projects from "../../data/projects";

function Projects() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <section className="min-h-screen bg-[#020617] flex flex-col items-center justify-center text-white">

        <div className="w-20 h-20 border-[6px] border-cyan-500 border-t-transparent rounded-full animate-spin"></div>

        <h2 className="text-4xl font-bold text-cyan-400 mt-8">
          Loading Projects...
        </h2>

        <p className="text-gray-400 text-xl mt-3">
          Please wait while the server starts.
        </p>

      </section>
    );
  }

  return (
    <section className="bg-[#020617] min-h-screen py-24 text-white">

      <div className="max-w-7xl mx-auto px-6">

        <h1 className="text-6xl font-bold text-center">
          My <span className="text-cyan-400">Projects</span>
        </h1>

        <p className="text-center text-gray-400 text-xl mt-5 mb-20">
          Some of my recent works and assignments.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;