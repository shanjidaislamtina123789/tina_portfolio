function ProjectCard({ project }) {
    return (
      <div className="bg-[#1E293B] rounded-2xl overflow-hidden shadow-lg hover:scale-105 hover:shadow-cyan-500/20 duration-300 flex flex-col h-full">
  
        {/* Project Image */}
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-64 object-cover"
        />
  
        {/* Content */}
        <div className="p-7 flex flex-col flex-1">
  
          <h2 className="text-4xl font-bold text-cyan-400">
            {project.title}
          </h2>
  
          <p className="text-gray-300 mt-5 text-lg leading-8">
            {project.description}
          </p>
  
          {/* Technology */}
          <div className="flex flex-wrap gap-3 mt-6">
            {project.technologies.map((tech, index) => (
              <span
                key={index}
                className="bg-cyan-500 px-5 py-2 rounded-full text-white"
              >
                {tech}
              </span>
            ))}
          </div>
  
          {/* Button */}
          <div className="mt-auto pt-8">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="block w-full text-center bg-cyan-500 hover:bg-cyan-600 duration-300 rounded-xl py-4 text-xl font-semibold"
            >
              View Code
            </a>
          </div>
  
        </div>
  
      </div>
    );
  }
  
  export default ProjectCard;