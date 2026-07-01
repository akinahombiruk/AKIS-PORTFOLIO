import ProjectCard from "./ProjectCard";
import hiwas from "../assets/hiwas.jpg";
import healing from "../assets/healing.png";
import maternal from "../assets/maternal.png";
const projects = [
  {
    title: "Maternal health and infant nutrition system",
    description:
      "a health care system for pregnant women and to thier infant childrens",
    image:
      maternal,
    github: "#",
    demo: "#",
  },

  {
    title: "Hiwas",
    description:
      "a news later on health and biomedical machines and equipments",
    image:
      hiwas,
    github: "https://github.com/akinahombiruk/hiwas-npp",
    demo: "https://hiwasnewspp.netlify.app/",
  },

  {
    title: "healing society",
    description:
      "a website to heal for womens who had a trumatic expriences ",
    image:
      healing,
    github: "https://github.com/akinahombiruk/healingsociety",
    demo: "#",
  },


];

function Projects() {
  return (
    <section
      id="projects"
      className="max-w-7xl mx-auto px-6 py-28"
    >
      <p className="uppercase tracking-[4px] text-[#b08f7a] text-sm">
        Portfolio
      </p>

      <h2 className="heading-font text-6xl mt-4">
        Featured Projects
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            {...project}
          />
        ))}

      </div>
    </section>
  );
}

export default Projects;