import { FiMoon } from "react-icons/fi";

function Navbar() {
  return (
    <nav className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">

      <h1 className="text-4xl heading-font italic">
        A
      </h1>

      <ul className="hidden md:flex gap-10 text-sm">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <div className="flex gap-3 items-center">
        <button className="w-10 h-10 rounded-full border border-[#d7c5b8] flex items-center justify-center">
          <FiMoon />
        </button>

       <a
  href="https://www.linkedin.com/in/akinahom-biruk"
  target="_blank"
  rel="noopener noreferrer"
  className="hidden md:block border border-[#d7c5b8] px-6 py-3 rounded-xl"
>
  Let's Connect
</a>
      </div>

    </nav>
  );
}

export default Navbar;