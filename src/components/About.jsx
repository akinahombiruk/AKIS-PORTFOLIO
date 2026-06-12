function About() {
  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-6 py-28"
    >
      <div className="grid lg:grid-cols-2 gap-16">

        <div>
          <p className="uppercase tracking-[4px] text-[#b08f7a] text-sm">
            About Me
          </p>

          <h2 className="heading-font text-6xl mt-4 leading-tight">
            I design with empathy
            <br />
            and code with clarity.
          </h2>

          <p className="mt-8 text-gray-600 leading-8">
            I'm a Software Developer passionate
            about building meaningful digital
            solutions. Currently pursuing my
            MSc in Computer Science
            specializing in Cybersecurity.
          </p>

          <ul className="mt-8 space-y-4">

            <li>🎓 MSc Computer Science (Cybersecurity)</li>

            <li>💻 Software Developer</li>

            <li>🎨 UI/UX Enthusiast</li>

            <li>📱 Social Media Manager</li>

          </ul>
        </div>

        <div className="grid grid-cols-2 gap-6">

          <div className="bg-white p-8 rounded-3xl border border-[#ece6e1]">
            <h3 className="text-xl font-semibold">
              UI/UX Design
            </h3>

            <p className="mt-3 text-gray-600">
              Designing intuitive and
              user-centered interfaces.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-[#ece6e1]">
            <h3 className="text-xl font-semibold">
              Web Development
            </h3>

            <p className="mt-3 text-gray-600">
              Creating responsive modern
              applications.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-[#ece6e1]">
            <h3 className="text-xl font-semibold">
              Problem Solving
            </h3>

            <p className="mt-3 text-gray-600">
              Turning complex ideas into
              elegant solutions.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-[#ece6e1]">
            <h3 className="text-xl font-semibold">
              Continuous Learning
            </h3>

            <p className="mt-3 text-gray-600">
              Exploring new technologies
              every day.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;