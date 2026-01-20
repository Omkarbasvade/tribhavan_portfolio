import { projectsData } from "./projectData";

const Projects = () => {
    return (
        <section id="projects" className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-6">

                {/* Section Header */}
                <div className="max-w-2xl mb-16 text-center md:text-left">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                        Projects
                    </h2>
                    <p className="mt-4 text-gray-600 text-lg">
                        A selection of projects showcasing my skills and experience.
                    </p>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projectsData.map((project) => (
                        <div
                            key={project.id}
                            className="bg-white rounded-xl shadow-md border border-gray-200
                            overflow-hidden transform hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
                        >
                            {/* Project Image */}
                            <div className="overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="h-48 w-full object-cover transition-transform duration-500 hover:scale-105"
                                />
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <h3 className="text-xl font-semibold text-gray-900">
                                    {project.title}
                                </h3>

                                <p className="mt-3 text-gray-600 text-sm leading-relaxed">
                                    {project.description}
                                </p>

                                {/* Tech Stack */}
                                <div className="mt-4 flex flex-wrap gap-2">
                                    {project.tech.map((tech, index) => (
                                        <span
                                            key={index}
                                            className="text-xs font-medium px-3 py-1
                                            bg-blue-100 text-blue-700 rounded-full"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                {/* Links */}
                                <div className="mt-6 flex items-center gap-4">
                                    {project.liveLink && (
                                        <a
                                            href={project.liveLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-sm font-medium text-blue-600 hover:underline"
                                        >
                                            Live Demo
                                        </a>
                                    )}
                                    {project.codeLink && (
                                        <a
                                            href={project.codeLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-sm font-medium text-gray-700 hover:underline"
                                        >
                                            Source Code
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Projects;
