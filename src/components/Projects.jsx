import profile from "../assets/profile1.jpg";

function Projects() {
  const projects = [
    {
      title: "Border Incident Dashboard",
      tech: "ASP.NET Core MVC",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
    },
    {
      title: "Friendship Status System",
      tech: "Entity Framework",
      image:
        "https://images.unsplash.com/photo-1551434678-e076c223a692",
    },
    {
      title: "Magazine Website",
      tech: "React",
      image:
        "https://images.unsplash.com/photo-1499750310107-5fef28a66643",
    },
    {
      title: "Women's Healing Website",
      tech: "Tailwind CSS",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    },
    {
      title: "Portfolio Website",
      tech: "React",
      image: profile,
    },
    {
      title: "Ride Hailing App",
      tech: "React Native",
      image:
        "https://images.unsplash.com/photo-1556740749-887f6717d7e4",
    },
  ];

  return (
    <section
      id="projects"
      className="max-w-7xl mx-auto px-6 py-24"
    >
      <div className="flex justify-between items-center">
        <div>
          <p className="uppercase tracking-[4px] text-[#b08f7a] text-sm">
            Featured Projects
          </p>

          <h2 className="heading-font text-6xl mt-4">
            Things I've Built.
          </h2>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl overflow-hidden border border-[#ece6e1] hover:-translate-y-2 transition duration-300"
          >
            <img
              src={project.image}
              alt={project.title}
              className="h-56 w-full object-cover"
            />

            <div className="p-6">
              <h3 className="text-xl font-semibold">
                {project.title}
              </h3>

              <p className="text-[#b08f7a] mt-2">
                {project.tech}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;