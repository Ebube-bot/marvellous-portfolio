
import FadeIn from "../components/FadeIn";
import { FaBriefcase } from "react-icons/fa";

function Experience() {
  const experiences = [
    {
      role: "Full Stack Developer",
      company: "Digital Dreams Academy",
      period: "2024 - Present",
      description:
        "Develop and maintain responsive web applications using React.js, JavaScript, Node.js, Express.js, Python, and database technologies. Work on user interfaces, backend functionality, API integration, troubleshooting, and software development projects.",
    },
    {
      role: "Executive Assistant to the CEO",
      company: "Hammersmith Group of Companies",
      period: "2024",
      description:
        "Provided executive and administrative support by coordinating schedules, organizing meetings, managing correspondence, preparing documents, and maintaining confidential records. Supported daily business operations through effective communication and organization.",
    },
    {
      role: "Receptionist",
      company: "Neesah Beauty & Spa",
      period: "2022 - 2023",
      description:
        "Managed front desk operations, welcomed clients, handled inquiries, scheduled appointments, maintained client records, and provided professional customer service.",
    },
    {
      role: "Receptionist",
      company: "Best Body Gym",
      period: "2022",
      description:
        "Handled customer inquiries, assisted with registrations, maintained records, welcomed visitors, and supported daily front desk and administrative operations.",
    },
  ];

  return (
    <section id="experience" className="py-20 px-6 md:px-16 bg-white">
      <div className="max-w-5xl mx-auto">

        <FadeIn>
          <div className="text-center mb-14">
            <FaBriefcase className="text-4xl text-blue-600 mx-auto mb-4" />

            <h2 className="text-4xl font-bold mb-4">
              Professional Experience
            </h2>

            <p className="text-gray-600 max-w-2xl mx-auto">
              My professional journey across software development,
              executive assistance, administration, and customer service.
            </p>
          </div>
        </FadeIn>

        <div className="relative border-l-2 border-blue-200 ml-3 md:ml-6 space-y-10">

          {experiences.map((experience, index) => (
            <FadeIn key={index}>
              <div className="relative pl-8 md:pl-10">

                <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-blue-600 border-4 border-white"></div>

                <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-lg transition duration-300">

                  <h3 className="text-xl md:text-2xl font-bold text-gray-900">
                    {experience.role}
                  </h3>

                  <h4 className="text-lg font-semibold mt-2 text-blue-600">
                    {experience.company}
                  </h4>

                  <p className="mt-2 text-sm font-semibold text-gray-500">
                    {experience.period}
                  </p>

                  <p className="mt-4 leading-relaxed text-gray-700">
                    {experience.description}
                  </p>

                </div>
              </div>
            </FadeIn>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Experience;
