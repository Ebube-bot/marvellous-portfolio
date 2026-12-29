
import FadeIn from "../components/FadeIn";

function Projects() {
  const projects = [
    {
      title: "CHMS (Church Management System)",
      description:
        "A full-stack Church Management System developed as my backend development capstone project at TSAcademy. The application was designed to support church administration, member record management, and daily operational processes.",
      technologies:
        "React.js, Node.js, Express.js, PostgreSQL, REST APIs, Git, GitHub",
      featured: true,
    },
    {
      title: "Breeze Fashion Academy",
      description:
        "A responsive educational website developed to strengthen online presence and deliver a user-friendly experience through modern web design and frontend development practices.",
      technologies: "React.js, JavaScript, HTML5, CSS3",
      featured: false,
    },
    {
      title: "RemoteWork",
      description:
        "A web platform focused on remote work opportunities, featuring responsive interfaces and functionality designed to improve the user experience.",
      technologies: "React.js, JavaScript, Node.js, APIs",
      featured: false,
    },
    {
      title: "ScholarshipChannel",
      description:
        "An educational platform designed to present scholarship opportunities in an accessible format, with responsive layouts and a user-friendly interface.",
      technologies: "React.js, JavaScript, HTML5, CSS3",
      featured: false,
    },
  ];

  return (
    <section id="projects" className="py-20 px-6 md:px-16 bg-gray-50">
      <div className="max-w-6xl mx-auto">

        <FadeIn>
          <h2 className="text-4xl font-bold text-center mb-4">
            My Projects
          </h2>

          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
            A showcase of my development experience, technical
            knowledge, and practical application of modern web
            technologies.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <FadeIn key={index}>
              <div
                className={`rounded-2xl p-7 shadow-md border h-full hover:-translate-y-2 hover:shadow-xl transition duration-300 ${
                  project.featured
                    ? "bg-gray-900 text-white border-gray-900"
                    : "bg-white text-gray-900"
                }`}
              >
                {project.featured && (
                  <p className="mb-4 font-semibold text-blue-400 uppercase text-sm tracking-wider">
                    Featured Project
                  </p>
                )}

                <h3 className="text-2xl font-bold mb-4">
                  {project.title}
                </h3>

                <p className="leading-relaxed mb-6 text-sm md:text-base">
                  {project.description}
                </p>

                <div>
                  <h4 className="font-bold mb-3">
                    Technologies Used
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.split(", ").map((tech, i) => (
                      <span
                        key={i}
                        className={`px-3 py-2 rounded-full text-xs font-medium border ${
                          project.featured
                            ? "border-gray-600 bg-gray-800 text-gray-200"
                            : "border-gray-200 bg-gray-50 text-gray-700"
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;
