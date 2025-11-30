import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaShareFromSquare } from "react-icons/fa6";
import {BASE_API_URL ,BASE_URL} from "./url.js"

const ProjectsSection = ({ id }) => {
  const [projects, setProjects] = useState([]);
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const titleLineRef = useRef(null)
  const [selectedProject, setSelectedProject] = useState(null);


  // FETCH API
  useEffect(() => {
    fetch(`${BASE_API_URL}/featured-projects`)
      .then((res) => res.json())
      .then((data) => setProjects(data))
      .catch((err) => console.error("Erreur GET:", err));
  }, []);

  // ANIMATIONS
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
     
    gsap.from(".project-card", {
      opacity: 0,
      y: 80,
      duration: 1.2,
      ease: "power3.out",
      stagger: 0.2,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
      },
    });
    
  }, 
  []);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
     
    gsap.fromTo(titleRef.current,
      {
        y:100,
        opacity:0,
      },
      {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        toggleActions:"play none none reverse",
      },
    });
    //title line animation
    gsap.fromTo(titleLineRef.current,
      {
        width:"0%",
        opacity:0,
      },
      {
        width:"100%",
      opacity: 1,
      duration: 1.5,
      ease: "power3.inOut",
      delay:0.3,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        toggleActions:"play none none reverse",
      },
    });

    
  }, 
  []);

  return (
    
    <section  id={id}
      ref={sectionRef}
      className="relative py-20 bg-[#f6f6f6] overflow-hidden"
    >
      {/* TITLE */}
      <div className="container mx-auto mb-12 px-4 text-center">
        <h2 ref={titleRef} className="text-4xl font-bold text-black text-center mb-4 md:text-5xl lg:text-6xl">Featured Projects</h2>
        <div ref={titleLineRef} className="w-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto opacity-0"></div>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-6 max-w-6xl mx-auto">
        {projects.map((project) => (
          <div
            key={project.id}
             onClick={() => setSelectedProject(project)}
            className="project-card p-5 rounded-2xl shadow-xl bg-white hover:shadow-2xl transition-all duration-300 border border-gray-200"
          >
            {/* IMAGE AVEC HOVER ZOOM */}
            <div className="overflow-hidden rounded-xl">
              <img
                src={`${BASE_URL}/storage/${project.photo}`}
                className="w-full h-56 object-cover rounded-xl transition-transform duration-500 hover:scale-110"
              />
            </div>

            {/* TITLE + ICON */}
            <h3 className="mt-4 text-xl font-bold flex items-center justify-between text-gray-900">
              {project.title}
              <FaShareFromSquare className="text-purple-600" />
            </h3>

            {/* YTB LINK */}
            {project.link_video_ytb && (
              <a
                href={project.link_video_ytb}
                target="_blank"
                className="text-blue-600 font-semibold mt-2 inline-block hover:underline"
              >
                ▶ Watch on YouTube
              </a>
            )}
          </div>
        ))}
      </div>
      {selectedProject && (
  <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50">
    
    <div className="bg-white rounded-2xl p-6 w-[90%] max-w-xl shadow-2xl relative animate-fade-in">

      {/* Bouton fermer */}
      <button
        onClick={() => setSelectedProject(null)}
        className="absolute top-3 right-3 text-gray-700 text-xl hover:text-red-500"
      >
        ✕
      </button>

      {/* Image */}
      <img
        src={`${BASE_URL}/storage/${selectedProject.photo}`}
        className="w-full rounded-xl mb-4 object-cover"
      />

      {/* Titre */}
      <h3 className="text-2xl font-bold text-gray-900 mb-3">
        {selectedProject.title}
      </h3>

      {/* Lien YouTube */}
      {selectedProject.link_video_ytb && (
        <a
          href={selectedProject.link_video_ytb}
          target="_blank"
          className="text-blue-600 font-semibold hover:underline"
        >
          ▶ Watch on YouTube
        </a>
      )}

    </div>
  </div>
)}

    </section>
  );
};

export default ProjectsSection;
