
import heroImage from "../assets/profile-photo.jpg";
import FadeIn from "../components/FadeIn";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center px-6 md:px-16 pt-28 pb-16 bg-gradient-to-br from-white via-blue-50 to-gray-100"
    >
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">

        <FadeIn>
          <div>
            <p className="text-blue-600 font-bold tracking-widest mb-4">
              HELLO, WELCOME TO MY PORTFOLIO
            </p>

            <h1 className="text-4xl md:text-6xl font-bold mb-5 text-gray-900 leading-tight">
              Maduagum Marvellous Ebubechi
            </h1>

            <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-blue-700">
              Full Stack Developer
              <span className="text-gray-500"> | </span>
              Executive Assistant
            </h2>

            <p className="text-lg leading-relaxed mb-8 text-gray-600">
              I create responsive, user-friendly web applications using
              React.js, JavaScript, Node.js, Python, and modern web
              technologies. I also bring professional experience in
              executive assistance and administration, combining
              technical knowledge with communication, organization,
              and problem-solving skills.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="px-7 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition shadow-md"
              >
                View My Projects
              </a>

              <a
                href="/resume.pdf"
                download
                className="px-7 py-3 rounded-lg border-2 border-blue-600 text-blue-700 font-semibold hover:bg-blue-600 hover:text-white transition"
              >
                Download Resume
              </a>
            </div>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-200 rounded-full blur-2xl opacity-40"></div>

              <img
                src={heroImage}
                alt="Maduagum Marvellous Ebubechi"
                className="relative w-72 h-72 md:w-96 md:h-96 object-cover rounded-full border-8 border-white shadow-2xl"
              />
            </div>
          </div>
        </FadeIn>

      </div>
    </section>
  );
}

export default Hero;
