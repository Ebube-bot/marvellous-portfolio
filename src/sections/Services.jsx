
import FadeIn from "../components/FadeIn";
import {
  FaCode,
  FaServer,
  FaUserTie,
  FaTools,
} from "react-icons/fa";

function Services() {
  const services = [
    {
      icon: <FaCode className="text-4xl text-blue-600" />,
      title: "Frontend Development",
      description:
        "Creating responsive, modern, and user-friendly websites and web applications using React.js, JavaScript, HTML, CSS, and Tailwind CSS.",
    },
    {
      icon: <FaServer className="text-4xl text-green-600" />,
      title: "Backend Development",
      description:
        "Building server-side applications, REST APIs, and database-driven solutions using Node.js, Express.js, Python, MongoDB, and PostgreSQL.",
    },
    {
      icon: <FaUserTie className="text-4xl text-purple-600" />,
      title: "Executive & Administrative Support",
      description:
        "Supporting executives and business operations through administrative coordination, scheduling, document management, communication, and organization.",
    },
    {
      icon: <FaTools className="text-4xl text-orange-600" />,
      title: "Technical Support & Problem Solving",
      description:
        "Identifying technical issues, troubleshooting applications, testing websites, and helping improve digital workflows and business processes.",
    },
  ];

  return (
    <section id="services" className="py-20 px-6 md:px-16 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <h2 className="text-4xl font-bold text-center mb-4">
            What I Do
          </h2>

          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
            I combine software development knowledge, administrative
            experience, and problem-solving abilities to create
            digital solutions and support effective business operations.
          </p>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <FadeIn key={index}>
              <div className="bg-white rounded-2xl shadow-md p-7 border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition duration-300 h-full">
                <div className="mb-5">
                  {service.icon}
                </div>

                <h3 className="text-xl font-semibold mb-4">
                  {service.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
