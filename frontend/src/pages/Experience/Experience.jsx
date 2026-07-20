function Experience() {
  return (
    <section className="min-h-screen bg-[#020617] text-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Title */}
        <h1 className="text-6xl font-bold text-center mb-20">
          <span className="text-cyan-400">Experience</span>
        </h1>

        {/* Cards Container */}
        <div className="space-y-12">

          {/* Card 1: Frontend Developer Learner */}
          <div className="bg-[#1E293B] border-2 border-cyan-500 rounded-3xl p-10 hover:shadow-xl hover:shadow-cyan-500/20 duration-300">
            <h2 className="text-5xl font-bold mb-5">
              Frontend Developer Learner
            </h2>
            <p className="text-gray-400 text-2xl mb-10">
              2025 - Present
            </p>
            <ul className="space-y-8 text-2xl text-gray-300 list-disc pl-8">
              <li>Completed 8+ frontend development assignments.</li>
              <li>Built responsive websites using HTML, CSS and JavaScript.</li>
              <li>Developed React applications with Tailwind CSS.</li>
              <li>Learned reusable components, routing and API integration.</li>
            </ul>
          </div>

          {/* Card 2: Competitive Programmer */}
          <div className="bg-[#1E293B] border-2 border-cyan-500 rounded-3xl p-10 hover:shadow-xl hover:shadow-cyan-500/20 duration-300">
            <h2 className="text-5xl font-bold mb-2">
              Competitive Programmer
            </h2>
            <span className="text-cyan-400 text-3xl font-semibold block mb-4">
              Codeforces & CodeChef
            </span>
            <p className="text-gray-400 text-2xl mb-10">
              2025 - Present
            </p>
            <ul className="space-y-8 text-2xl text-gray-300 list-disc pl-8 mb-10">
              <li>Regularly solving algorithmic programming problems.</li>
              <li>Practicing Data Structures and Algorithms.</li>
              <li>Participating in online programming contests.</li>
              <li>Improving logical thinking and problem-solving skills.</li>
            </ul>
            <div className="flex flex-wrap gap-6">
              <a 
                href="https://codeforces.com/profile/shanjidaislamtina123789" 
                target="_blank" 
                rel="noreferrer" 
                className="bg-cyan-500 text-[#020617] font-bold text-xl px-8 py-3.5 rounded-2xl hover:bg-cyan-400 transition duration-300 shadow-md"
              >
                Codeforces
              </a>
              <a 
                href="https://www.codechef.com/users/shanjida_islam" 
                target="_blank" 
                rel="noreferrer" 
                className="border-2 border-cyan-500 text-cyan-400 font-bold text-xl px-8 py-3.5 rounded-2xl hover:bg-cyan-500/10 transition duration-300"
              >
                CodeChef
              </a>
            </div>
          </div>

          {/* Card 3: Hackathon Participant */}
          <div className="bg-[#1E293B] border-2 border-cyan-500 rounded-3xl p-10 hover:shadow-xl hover:shadow-cyan-500/20 duration-300">
            <h2 className="text-5xl font-bold mb-2">
              Hackathon Participant
            </h2>
            <span className="text-cyan-400 text-3xl font-semibold block mb-4">
              University Hackathon
            </span>
            <p className="text-gray-400 text-2xl mb-10">
              2025
            </p>
            <ul className="space-y-8 text-2xl text-gray-300 list-disc pl-8 mb-10">
              <li>Participated in a university-level hackathon.</li>
              <li>Worked collaboratively with team members.</li>
              <li>Developed an innovative software solution.</li>
              <li>Improved teamwork, communication and presentation skills.</li>
              <li>Received a participation certificate.</li>
            </ul>
            {/* Modified Button to Open PDF from Public Folder */}
            <div>
              <a 
                href="/certificate.pdf" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-block bg-cyan-500 text-[#020617] font-bold text-xl px-8 py-3.5 rounded-2xl hover:bg-cyan-400 transition duration-300 shadow-md"
              >
                View Certificate
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Experience;