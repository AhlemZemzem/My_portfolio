import {motion} from "framer-motion";
import me1 from "/image/me1.png";
import {BASE_API_URL} from "./url.js"

const HeroSection = () => {
  return (
    <section className="h-screen flex xl:flex-row flex-col-reverse items-center justify-between lg:px-24 px-10 relative overflow-hidden">
      {/* leftsection*/}
      <div className="z-40 xl:mb-0 mb-[20%]">
        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 40,
            damping: 25,
            delay: 1.3,
            duration: 1.5,
          }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold z-10 mb-6"
        >
          Designing Your <br /> Future
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 40,
            damping: 25,
            delay: 1.8,
            duration: 1.5,
          }}
          className="text-xl md:text-1xl lg:text-2xl text-purple-200 max-w-2xl"
        >
         I am a dedicated developer and designer skilled in web and mobile apps,
          as well as IoT projects. I create clean, 
          easy-to-use interfaces and build solutions
           that are both functional and well-designed.
        </motion.p>
        <motion.div
  initial={{ opacity: 0, y: 80 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    type: "spring",
    stiffness: 40,
    damping: 25,
    delay: 2,
    duration: 1.5,
  }}
  className="text-xl md:text-xl lg:text-2xl text-purple-200 max-w-2xl p-8"
>
  <a
    href={`${BASE_API_URL}/cv/download`}
    download
    className="   px-4 py-2 text-sm     
    md:px-6 md:py-3 md:text-base   
    lg:px-8 lg:py-3 lg:text-lg    
     rounded-xl border border-purple-300
      bg-white/10 backdrop-blur-md shadow-lg
       hover:bg-purple-500/20 transition-all duration-300"
  >
    Download CV
  </a>
</motion.div>

      </div>
      <motion.div
  initial={{ opacity: 0, y: 80 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    type: "spring",
    stiffness: 40,
    damping: 25,
    delay: 2,
    duration: 1.5,
  }}
  className="photo md:w-80 md:h-3 lg:w-1/2  flex justify-center"
>
  <img 
    src={me1} 
    alt="photo" 
    className="w-80  md:mt-3  lg:w-96 xl:w-auto max-w-full h-auto" 
  />
</motion.div>
    </section>
  );
};

export default HeroSection;
