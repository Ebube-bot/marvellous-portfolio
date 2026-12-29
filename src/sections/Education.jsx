
import FadeIn from "../components/FadeIn";
import { FaGraduationCap, FaLaptopCode, FaServer } from "react-icons/fa";

function Education() {
  const education = [
    {
      icon: <FaGraduationCap className="text-4xl text-blue-600" />,
      title: "Bachelor of Arts (B.A.) Theatre Arts",
      institution: "Alex Ekwueme Federal University, Ebonyi State, Nigeria",
      year: "Completed in 2022",
      description:
        "Developed creativity, communication, presentation, and critical thinking skills through academic study.",
    },
    {
      icon: <FaLaptopCode className="text-4xl text-green-600" />,
      title: "Frontend Development Training",
      institution: "Digital Dreams Academy",
      year: "Completed in 2025",
      description:
        "Gained practical knowledge of frontend development and building responsive, user-friendly web applications.",
    },
    {
      icon: <FaServer className="text-4xl text-purple-600" />,
      title: "Backend Development Training",
      institution: "TSAcademy",
      year: "Completed in 2026",
      description:
        "Gained practical experience in server-side development, REST APIs, databases, authentication, and full-stack application development.",
      project: "CHMS (Church Management System)",
    },
  ];

  return (
    <section id="education" className="py-20 px-6 md:px-16 bg-gray-50">
      <div className="max-w-7xl mx-auto">

        <FadeIn>
          <h2 className="text-4xl font-bold text-center mb-4">
            Education & Training
          </h2>

          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
            My academic background and professional training have
            helped me develop both technical and professional skills.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {education.map((item, index) => (
            <FadeIn key={index}>
              <div className="bg-white border border-gray-100 rounded-2xl p-7 shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300 h-full">

                <div className="mb-5">
                  {item.icon}
                </div>

                <h3 className="text-xl font-bold mb-3">
                  {item.title}
                </h3>

                <p className="font-semibold text-gray-800 mb-2">
                  {item.institution}
                </p>

                <p className="text-blue-600 font-medium mb-4">
                  {item.year}
                </p>

                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>

                {item.project && (
                  <div className="mt-5 p-4 bg-purple-50 rounded-lg">
                    <p className="font-semibold text-purple-800">
                      Capstone Project
                    </p>
                    <p className="text-gray-700 mt-1">
                      {item.project}
                    </p>
                  </div>
                )}

              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
