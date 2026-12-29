
import FadeIn from "../components/FadeIn";

function Skills() {
  const skills = [
    {
      category: "Frontend Development",
      items: [
        "React.js",
        "JavaScript (ES6+)",
        "HTML5",
        "CSS3",
        "Bootstrap",
        "Responsive Design",
        "Tailwind CSS",
      ],
    },
    {
      category: "Backend Development",
      items: [
        "Node.js",
        "Express.js",
        "Python",
        "REST APIs",
        "JSON",
        "Authentication",
      ],
    },
    {
      category: "Database & Development Tools",
      items: [
        "MongoDB",
        "PostgreSQL",
        "Git",
        "GitHub",
        "VS Code",
        "Postman",
        "Browser DevTools",
      ],
    },
    {
      category: "Professional & Administrative Skills",
      items: [
        "Problem Solving",
        "Communication",
        "Team Collaboration",
        "Time Management",
        "Technical Documentation",
        "Executive Support",
        "Administrative Coordination",
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 px-6 md:px-16 bg-white">
      <div className="max-w-6xl mx-auto">

        <FadeIn>
          <h2 className="text-4xl font-bold text-center mb-4">
            Technical & Professional Skills
          </h2>

          <p className="text-center text-gray-600 mb-12">
            Skills developed through professional experience,
            frontend training at Digital Dreams Academy,
            and backend training at TSAcademy.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <FadeIn key={index}>
              <div className="bg-gray-50 shadow-md rounded-2xl p-6 border hover:shadow-xl transition duration-300 h-full">

                <h3 className="text-2xl font-semibold mb-4">
                  {skill.category}
                </h3>

                <div className="flex flex-wrap gap-3">
                  {skill.items.map((item, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 bg-white border rounded-full text-sm hover:border-blue-500 hover:text-blue-600 transition"
                    >
                      {item}
                    </span>
                  ))}
                </div>

              </div>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
