import { useRef, useEffect, useState } from "react";
import { motion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MdLocationOn } from "react-icons/md";
import {BASE_API_URL} from "./url.js"

const Experience = ({ id }) => {
  const [experiences, setExperiences] = useState([]);
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const introRef = useRef(null);

  // 🔥 Fetch expériences Laravel
  useEffect(() => {
    fetch(`${BASE_API_URL}/experiences`)
      .then((res) => res.json())
      .then((data) => setExperiences(data))
      .catch((err) => console.error("Erreur fetch:", err));
  }, []);

  // 🔥 Animation GSAP
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (titleRef.current) {
      gsap.fromTo(
        titleRef.current,
        { y: 100, opacity: 0 },
        {
          y: -80,
          opacity: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 40%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }

    if (introRef.current) {
      gsap.fromTo(
        introRef.current,
        { y: 100, opacity: 0, filter: "blur(10px)" },
        {
          y: -70,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 40%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }
 
  }, []);

  return (
    <section id={id}
      ref={sectionRef}
      className="min-h-screen px-10 py-20 relative overflow-hidden bg-gradient-to-b from-[#9a74cf50] to-black "
    >
      {/* STARS */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${10 + i * 3}px`,
              height: `${10 + i * 3}px`,
              backgroundColor: "white",
              opacity: 0.2 + Math.random() * 0.4,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* TITRE */}
      <h1
        ref={titleRef}
        className="text-4xl md:text-6xl font-bold sm:mb-15 text-center text-white opacity-0"
      >
        Experience
      </h1>

      {/* LISTE EXPERIENCES */}
      <div
        ref={introRef}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8 max-w-3xl mx-auto px-4 mt-6"
      >
        {experiences.map((exp) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="p-6 rounded-2xl backdrop-blur-lg bg-white/10 border border-white/20 text-white shadow-lg transition-all duration-300
    hover:scale-[1.03] hover:shadow-2xl hover:bg-white/20"
          >
            <h2 className="text-2xl font-bold">{exp.titre}</h2>
            <p className="text-sm text-gray-300 flex flex-row "><MdLocationOn className="mr-2" />{exp.lieu}</p>

            <p className="mt-3 text-gray-200">
              {exp.description}
            </p>

            <div className="mt-4 text-sm text-gray-400">
              📅 {exp.date_debut} → {exp.date_fin ?? "Présent"}
            </div>

            <span
              className={`mt-3 inline-block px-3 py-1 rounded-full text-sm ${
                exp.type ==="Internship"
                  ? "bg-blue-500"
                  : "bg-green-500"
              }`}
            >
              {exp.type}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
