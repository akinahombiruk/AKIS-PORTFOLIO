import {
  FaReact,
  FaNodeJs,
  FaFigma,
} from "react-icons/fa";

import {
  SiJavascript,
  SiTailwindcss,
  SiDotnet,
  SiPostgresql,
  SiCanva,
} from "react-icons/si";

import { FaDatabase } from "react-icons/fa";
function Skills() {
  const skills = [
    {
      title: "Frontend",
      items: [
        { name: "React", icon: <FaReact /> },
        { name: "JavaScript", icon: <SiJavascript /> },
        { name: "Tailwind CSS", icon: <SiTailwindcss /> },
      ],
    },
    {
      title: "Backend",
      items: [
        { name: "Node.js", icon: <FaNodeJs /> },
        { name: "ASP.NET Core", icon: <SiDotnet /> },
      ],
    },
    {
      title: "Database",
      items: [
       { name: "SQL Server", icon: <FaDatabase /> },
        { name: "PostgreSQL", icon: <SiPostgresql /> },
      ],
    },
    {
      title: "Design",
      items: [
        { name: "Figma", icon: <FaFigma /> },
        { name: "Canva", icon: <SiCanva /> },
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="max-w-7xl mx-auto px-6 py-24"
    >
      <p className="uppercase tracking-[4px] text-[#b08f7a] text-sm">
        My Skills
      </p>

      <h2 className="heading-font text-6xl mt-4">
        Technologies I work with.
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-white border border-[#ece6e1] rounded-3xl p-8 hover:-translate-y-2 transition duration-300"
          >
            <h3 className="font-semibold text-xl mb-6">
              {skill.title}
            </h3>

            <div className="space-y-4">
              {skill.items.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3"
                >
                  <span className="text-2xl text-[#b08f7a]">
                    {item.icon}
                  </span>

                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;