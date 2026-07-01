import { motion } from "framer-motion";

function Timeline() {
  const timeline = [
    {
      year: "2024",
      title: "B.Sc. in Computer Science",
      description:
        "Graduated from Jimma University (Jimma Institute of Technology) with a degree in Computer Science."
    },
    {
      year: "2024",
      title: "Started MSc Computer Science",
      description:
        "Specializing in Cybersecurity while strengthening my software development skills.",
    },
    {
      year: "2025",
      title: "Software Developer",
      description:
        "Working on ASP.NET Core MVC applications, dashboards, and management systems.",
    },
   
    {
      year: "2026",
      title: "Full Stack Engineer",
      description:
        "Building scalable applications and impactful digital experiences.",
    },
  ];

  return (
    <section
      id="journey"
      className="max-w-6xl mx-auto px-6 py-28"
    >
      <p className="uppercase tracking-[4px] text-[#b08f7a] text-sm">
        My Journey
      </p>

      <h2 className="heading-font text-6xl mt-4">
        A Timeline of Growth
      </h2>

      <div className="mt-16">

        {timeline.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex gap-8 mb-12"
          >
            <div className="min-w-[100px]">
              <span className="text-[#b08f7a] font-semibold">
                {item.year}
              </span>
            </div>

            <div className="border-l-2 border-[#d7c5b8] pl-8">
              <h3 className="text-2xl font-semibold">
                {item.title}
              </h3>

              <p className="text-gray-600 mt-3">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}

      </div>
    </section>
  );
}

export default Timeline;