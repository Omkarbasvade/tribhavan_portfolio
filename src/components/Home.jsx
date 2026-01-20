import pribhavanpic from './tribhuvanProfilePic.png'
const Home = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-gradient-to-b from-white to-gray-50"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div>
          <p className="text-sm font-semibold tracking-wide text-blue-600 mb-3">
            HELLO, I’M
          </p>

          <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight">
            Tribhuvan Patil
            <br />
            <span className="text-blue-600">Frontend Developer</span>
          </h1>

          <p className="mt-6 text-gray-600 text-lg max-w-xl">
            I build clean, responsive, and production-ready web interfaces
            using modern technologies like React and Tailwind CSS.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center justify-center px-6 py-3
              bg-blue-600 text-white font-medium rounded-lg
              hover:bg-blue-700 transition"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center px-6 py-3
              border border-gray-300 text-gray-800 font-medium rounded-lg
              hover:border-gray-400 hover:bg-gray-100 transition"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Right Content (Profile / Illustration Placeholder) */}
       <div className="flex justify-center md:justify-end">
  <div
    className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden
    shadow-xl border-4 border-white"
  >
    <img
      src={pribhavanpic}
      alt="Tribhuvan profile"
      className="w-full h-full object-cover"
    />
  </div>
</div>


      </div>
    </section>
  );
};

export default Home;
