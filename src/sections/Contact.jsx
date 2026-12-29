
import FadeIn from "../components/FadeIn";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="py-20 px-6 md:px-16 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto">

        <FadeIn>
          <h2 className="text-4xl font-bold text-center mb-4">
            Let's Connect
          </h2>

          <p className="text-gray-300 text-center max-w-2xl mx-auto mb-12">
            I am open to exciting opportunities in software development,
            executive assistance, and administrative support.
            If you have an opportunity or would like to work together,
            I would be happy to hear from you.
          </p>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          <FadeIn>
            <div className="bg-gray-800 p-7 rounded-2xl text-center hover:bg-gray-700 transition">
              <FaEnvelope className="text-3xl text-blue-400 mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Email Me</h3>
              <a
                href="mailto:ebubechiohaka@gmail.com"
                className="text-gray-300 hover:text-blue-400 break-all"
              >
                ebubechiohaka@gmail.com
              </a>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="bg-gray-800 p-7 rounded-2xl text-center hover:bg-gray-700 transition">
              <FaPhone className="text-3xl text-blue-400 mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Call Me</h3>
              <a
                href="tel:+2347038783322"
                className="text-gray-300 hover:text-blue-400"
              >
                +234 703 878 3322
              </a>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="bg-gray-800 p-7 rounded-2xl text-center hover:bg-gray-700 transition">
              <FaMapMarkerAlt className="text-3xl text-blue-400 mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Location</h3>
              <p className="text-gray-300">Abuja, Nigeria</p>
            </div>
          </FadeIn>

        </div>

        <FadeIn>
          <div className="text-center mt-14">
            <h3 className="text-xl font-semibold mb-5">
              Connect With Me
            </h3>

            <div className="flex justify-center gap-8">

              <a
                href="www.linkedin.com/in/ohaka-stephanie-861940280"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-3xl text-gray-300 hover:text-blue-400 transition"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>
        </FadeIn>

        <div className="border-t border-gray-700 mt-16 pt-6 text-center text-gray-400 text-sm">
          © {new Date().getFullYear()} Maduagum Marvellous Ebubechi. All rights reserved.
        </div>

      </div>
    </section>
  );
}

export default Contact;
