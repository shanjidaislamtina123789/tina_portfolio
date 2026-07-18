function Home() {
    return (
      <section
        id="home"
        className="min-h-screen bg-[#0F172A] text-white flex items-center"
      >
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
  
          {/* Left */}
  
          <div>
  
            <p className="text-cyan-400 text-xl font-semibold">
              Hello, I'm
            </p>
  
            <h1 className="text-6xl font-bold mt-4">
              Shanjida Islam Tina
            </h1>
  
            <h2 className="text-3xl mt-5 text-gray-300">
              Frontend React Developer
            </h2>
  
            <p className="mt-8 text-gray-400 leading-8">
              Passionate CSE student interested in building
              responsive web applications using React,
              Tailwind CSS, Firebase and MongoDB.
            </p>
  
            <div className="flex gap-5 mt-10">
  
              <a
                href="/projects"
                className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-lg font-semibold duration-300"
              >
                View Projects
              </a>
  
              <a
                href="/cv.pdf"
                className="border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white px-8 py-4 rounded-lg font-semibold duration-300"
              >
                Download CV
              </a>
  
            </div>
  
          </div>
  
          {/* Right */}
  
          <div className="flex justify-center">
  
            <img
              src="/profile.jpeg"
              alt="Profile"
              className="w-96 h-96 rounded-full object-cover border-4 border-cyan-400"
            />
  
          </div>
  
        </div>
      </section>
    );
  }
  
  export default Home;