import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lottie from "lottie-react";
import Technologie from "./Technologie";
import {BASE_API_URL} from "./url.js"
import lottie from "../../public/image/lottie.json";
const AboutSection = ({ id }) => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const introRef = useRef(null);
  const [about, setAbout] = useState("");

  //const starsRef = useRef([]);

  useEffect(() => {
  // Fetch About Me text
   fetch(`${BASE_API_URL}/about-me`)
    .then((res) => res.json())
    .then((data) => {
      setAbout(data?.textme || ""); // selon votre colonne
    })
    .catch((error) => console.error("Error fetching about me:", error));

  gsap.registerPlugin(ScrollTrigger);

  gsap.fromTo(
    titleRef.current,
    { y: 100, opacity: 0 },
    {
    y: -250,
      opacity: 1,
      duration: 0.8,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 40%",
        toggleActions: "play none none reverse",
      },
    }
  );

  gsap.fromTo(
    introRef.current,
    { y: 100, opacity: 0, filter: "blur(10px)" },
    {
      y: -550,
      opacity: 1,
      filter: "blur(0px)",
      duration: 1.5,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 40%",
        toggleActions: "play none none reverse",
      },
    }
  );
 

 

}, 
  
  []);

  return (
    <section id={id}
      ref={sectionRef}
      className="h-screen relative overflow-hidden bg-gradient-to-b from-black to-[#9a74cf50]"
    >
      <div className="absolute inset-0 overflow-hidden">
        {/*Stars */}
        {[...Array(10)].map((_, i) => (
          <div
          
            key={`star-${i}`}
            className="absolute rounded-full"
            style={{
              width: `${10 + i * 3}px`,
              height: `${10 + i * 3}px`,
              backgroundColor: "white",
              opacity: 0.2 + Math.random() * 0.4,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          ></div>
        ))}
      </div>
      <div className="container mx-auto px-4 h-full flex flex-col items-center justify-center">
        <h1
          ref={titleRef}
          className="text-4xl md:text-6xl font-bold sm:mb-15 text-center text-white opacity-0"
        >
          About Me
        </h1>
      </div>

      <div
  ref={introRef}
  className="flex flex-col md:flex-row items-center md:items-start w-full px-4 lg:px-24  md:mt-5 gap-8"
>

  {/* TEXTE */}
  <h3 className="mt-14 text-s md:text-1xl lg:text-2xl text-purple-200 tracking-wider max-w-[26rem] md:max-w-[35rem] lg:max-w-[50rem] text-left md:text-left leading-relaxed">
    {about}
    <Technologie ref={introRef} className="flex justify-center md:h-6 md:w-14 " />
  </h3>

  {/* LOTTIE */}
  <div className="flex  md:justify-center w-full h-full">
    <Lottie
      animationData={lottie}
      loop={true}
    />
  </div>



</div>
    </section>
    
    
  );
};

export default AboutSection;
