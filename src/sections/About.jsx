
import FadeIn from "../components/FadeIn";

function About() {
  return (
    <section id="about" className="py-20 px-6 md:px-16 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <h2 className="text-4xl font-bold mb-4 text-center">
            About Me
          </h2>

          <p className="text-center text-gray-600 mb-10">
            A little about my background, experience, and passion.
          </p>

          <div className="bg-white rounded-2xl p-8 md:p-10 shadow-md border">
            <p className="text-lg leading-relaxed mb-5 text-gray-700">
              I am a Full Stack Developer passionate about building
              responsive, user-friendly, and practical web applications.
              I work with technologies such as React.js, JavaScript,
              Node.js, Express.js, Python, and database systems.
            </p>

            <p className="text-lg leading-relaxed mb-5 text-gray-700">
              Through my backend development training at TSAcademy,
              I gained practical experience in server-side development,
              REST APIs, database management, and full-stack application
              development. My capstone project was a Church Management
              System (CHMS).
            </p>

            <p className="text-lg leading-relaxed mb-5 text-gray-700">
              I also hold a degree in Theatre Arts, and my professional
              background in executive assistance and administration has
              helped me develop strong communication, creativity,
              organization, and problem-solving skills.
            </p>

            <p className="text-lg leading-relaxed text-gray-700">
              I enjoy learning new technologies, developing meaningful
              digital solutions, and working with teams to turn ideas
              into practical results. I bring together technical
              knowledge, creativity, and administrative experience
              in everything I do.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

export default About;
