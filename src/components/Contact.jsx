import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="max-w-7xl mx-auto px-6 py-28"
    >
      <div className="grid lg:grid-cols-2 gap-16">

        {/* Left */}

        <div>
          <p className="uppercase tracking-[4px] text-[#b08f7a] text-sm">
            Let's Connect
          </p>

          <h2 className="heading-font text-6xl mt-4 leading-tight">
            Have a project in mind?
            <br />
            Let's create something
            amazing together.
          </h2>

          <p className="text-gray-600 mt-8">
            I'm currently available for freelance work,
            collaborations, and exciting opportunities.
          </p>

         <div className="mt-10">

  <div className="flex items-center gap-8 text-2xl">

    <a
      href="mailto:akibiruk@gmail.com"
      className="hover:text-[#b08f7a] transition duration-300"
    >
      <FaEnvelope />
    </a>

    <a
      href="https://www.linkedin.com/in/akinahom-biruk"
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-[#b08f7a] transition duration-300"
    >
      <FaLinkedin />
    </a>

    <a
      href="https://github.com/akinahombiruk"
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-[#b08f7a] transition duration-300"
    >
      <FaGithub />
    </a>

  </div>

  <div className="flex items-center gap-3 mt-8 text-gray-600">
    <FaMapMarkerAlt />
    <span>Addis Ababa, Ethiopia</span>
  </div>

</div>
        </div>

        {/* Right */}

        <div className="bg-white border border-[#ece6e1] rounded-3xl p-8">

          <form className="space-y-5">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 border border-[#ece6e1] rounded-xl outline-none"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-4 border border-[#ece6e1] rounded-xl outline-none"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full p-4 border border-[#ece6e1] rounded-xl outline-none"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-[#d7c5b8] py-4 rounded-xl"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}

export default Contact;