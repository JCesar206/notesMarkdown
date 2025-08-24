import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { SiTypescript, SiTailwindcss } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="fixed bottom-0 w-full bg-gray-950 text-white py-4">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-center items-center gap-4 md:gap-6">
        <div className="flex gap-4">
          <a href="https://github.com/JCesar206" target="_blank" className="hover:text-blue-400">
            <FaGithub size={24} />
          </a>
          <a href="https://www.linkedin.com/in/jcesar206" target="_blank" className="hover:text-blue-400">
            <FaLinkedin size={24} />
          </a>
          <a href="mailto:jcesar206@hotmail.com" className="hover:text-blue-400">
            <FaEnvelope size={24} />
          </a>
        </div>
        <p className="text-sm mt-2 md:mt-0 font-semibold text-center">&copy; {new Date().getFullYear()} 
					Notes Markdown. JulyDevops. Todos los derechos reservados. App hecha con</p>
					<p className="text-center hover:text-blue-500"><SiTypescript size={24} /></p>
					<p className="text-center hover:text-blue-500"><SiTailwindcss size={24} /></p>
      </div>
    </footer>
  );
}
