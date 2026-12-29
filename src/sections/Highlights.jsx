
import FadeIn from "../components/FadeIn";
import {
  FaBriefcase,
  FaLaptopCode,
  FaGraduationCap,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Highlights() {
  const highlights = [
    {
      icon: <FaBriefcase className="text-4xl text-blue-600" />,
      number: "3+",
      title: "Years of Professional Experience",
      description:
        "Experience across software development, executive assistance, administration, and customer service.",
    },
    {
      icon: <FaLaptopCode className="text-4xl text-green-600" />,
      number: "4+",
      title: "Projects Completed",
      description:
        "Built responsive web applications and backend systems using modern technologies.",
    },
    {
      icon: <FaGraduationCap className="text-4xl text-purple-600" />,
      number: "2025",
      title: "Frontend Development Training",
      description:
        "Completed Frontend Development Training at Digital Dreams Academy.",
    },
    {
      icon: <FaGraduationCap className="text-4xl text-orange-500" />,
      number: "2026",
      title: "Backend Development Training",
      description:
        "Completed practical backend development training at TSAcademy, including a Church Management System capstone project.",
    },
    {
      icon: <FaMapMarkerAlt className="text-4xl text-red-500" />,
      number: "Abuja",
      title: "Location",
      description:
        "Open to remote, hybrid, onsite, and relocation opportunities.",
    },
  ];

  return (
    <section id="highlights" className="py-20 px-6 md:px-16 bg-white">
      <div className="max-w-7xl mx-auto">

        <FadeIn>
          <h2 className="text-4xl font-bold text-center mb-4">
            Quick Highlights
          </h2>

          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
            A snapshot of my experience, technical background,
            professional training, and the value I bring to every team.
          </p>
        </FadeIn>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {highlights.map((item, index) => (
            <FadeIn key={index}>
              <div className="bg-white border rounded-2xl shadow-md p-6 h-full hover:-translate-y-2 hover:shadow-xl transition duration-300">

                <div className="mb-4">
                  {item.icon}
                </div>

                <h3 className="text-3xl font-bold mb-2">
                  {item.number}
                </h3>

                <h4 className="text-xl font-semibold mb-3">
                  {item.title}
                </h4>

                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>

              </div>
            </FadeIn>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Highlights;
