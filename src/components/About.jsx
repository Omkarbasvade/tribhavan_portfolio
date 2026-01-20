import propic from "./tribhuvanProfilePic.png";

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            About Me
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            A brief introduction about who I am and what I do.
          </p>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* Left: Image */}
          <div className="flex justify-center md:justify-start">
            <div
              className="w-72 h-72 md:w-80 md:h-80
              rounded-full overflow-hidden
              bg-gradient-to-tr from-blue-600 to-indigo-500
              p-1 shadow-xl"
            >
              <img
                src={propic}
                alt="Tribhuvan profile"
                className="w-full h-full rounded-full object-cover"
              />
            </div>
          </div>

          {/* Right: Text */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-900">
              I'm Tribhuvan, a Frontend Developer
            </h3>

            <p className="mt-6 text-gray-600 leading-relaxed">
              I am a passionate frontend developer focused on building clean,
              responsive, and user-friendly web interfaces. I enjoy transforming
              complex problems into simple, beautiful, and intuitive designs.
            </p>

            <p className="mt-4 text-gray-600 leading-relaxed">
              I work primarily with modern technologies like React, Tailwind CSS,
              and JavaScript, and I continuously improve my skills by building
              real-world projects and learning industry best practices.
            </p>

            {/* Info Grid */}
            <div className="mt-8 grid grid-cols-2 gap-4 text-gray-700">
              <div><span className="font-medium">Name:</span> Tribhuvan</div>
              <div><span className="font-medium">Role:</span> Frontend Developer</div>
              <div><span className="font-medium">Experience:</span> Fresher</div>
              <div><span className="font-medium">Location:</span> India</div>
            </div>

            {/* Button */}
            <div className="mt-10">
              <a
                href="#contact"
                className="inline-flex items-center px-6 py-3
                bg-blue-600 text-white font-medium rounded-lg
                hover:bg-blue-700 transition"
              >
                Let’s Connect
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
