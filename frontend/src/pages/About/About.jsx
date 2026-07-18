function About() {
    return (
      <section className="min-h-screen bg-[#020617] text-white py-24">
        <div className="max-w-7xl mx-auto px-6">
  
          <h1 className="text-5xl font-bold text-center text-cyan-400">
            About Me
          </h1>
  
          <div className="grid md:grid-cols-2 gap-12 items-center mt-20">
  
            {/* Image */}
            <div className="flex justify-center">
              <img
                src="/profile.jpeg"
                alt="Profile"
                className="w-80 h-80 rounded-2xl object-cover border-4 border-cyan-400"
              />
            </div>
  
  
            {/* Content */}
            <div>
  
              <h2 className="text-3xl font-bold">
                I'm Shanjida Islam Tina
              </h2>
  
              <p className="text-gray-400 mt-6 leading-8">
                I am a Computer Science and Engineering student with a strong
                interest in Frontend Development. I enjoy creating modern,
                responsive and user-friendly websites using React, Tailwind CSS,
                Firebase and REST APIs.
              </p>
  
              <p className="text-gray-400 mt-5 leading-8">
                I also have knowledge of C++, JavaScript, Node.js, Express.js and
                MongoDB. My goal is to become a professional Software Engineer and
                continuously improve my development skills.
              </p>
  
  
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-10">
  
  
                <div className="bg-[#0F172A] p-5 rounded-xl overflow-hidden">
                  <h3 className="text-cyan-400 font-bold">
                    Name
                  </h3>
                  <p className="mt-2">
                    Shanjida Islam Tina
                  </p>
                </div>
  
                <div className="bg-[#0F172A] p-5 rounded-xl overflow-hidden">
                  <h3 className="text-cyan-400 font-bold">
                    Country
                  </h3>
                  <p className="mt-2">
                    Bangladesh
                  </p>
                </div>
  
                <div className="bg-[#0F172A] p-5 rounded-xl overflow-hidden">
                  <h3 className="text-cyan-400 font-bold">
                    Education
                  </h3>
                  <p className="mt-2">
                    BSc in CSE
                  </p>
                </div>
  
  
                <div className="bg-[#0F172A] p-5 rounded-xl overflow-hidden">
                  <h3 className="text-cyan-400 font-bold">
                    Status
                  </h3>
                  <p className="mt-2 break-all">
                    Available for Internship
                  </p>
                </div>
  
              </div>
  
            </div>
  
          </div>
  
        </div>
      </section>
    );
  }
  
  export default About;