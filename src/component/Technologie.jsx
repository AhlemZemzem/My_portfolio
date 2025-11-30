import { RiReactjsLine } from 'react-icons/ri';
import { FaLaravel } from "react-icons/fa";
import { FaFlutter } from "react-icons/fa6";
import { RiTailwindCssFill } from "react-icons/ri";
import { TbBrandJavascript } from "react-icons/tb";
import { motion } from "motion/react";


const iconVariants = (duration) => ({
  initial: { y: -10 },
  animate: {
    y: [10, -10],
    transition: {
      duration,
      ease: "linear",
      repeat: Infinity,
      repeatType: "reverse",
    },
  },
});

const Technologie = () => {
  
  
  return (
    <section >
      <div className="flex  gap-7 p-10 "
      >
        <motion.div variants={iconVariants(2.5)} initial="initial" animate="animate"
  className="rounded-2xl border-4 border-neutral-800 p-3 md:p-3"
>
  <RiReactjsLine className="text-4xl md:text-5xl text-cyan-400" />
</motion.div>

<motion.div variants={iconVariants(3)} initial="initial" animate="animate"
  className="rounded-2xl border-4 border-neutral-800 p-3 md:p-3"
>
  <FaLaravel className="text-4xl md:text-5xl text-red-600" />
</motion.div>

<motion.div variants={iconVariants(3.5)} initial="initial" animate="animate"
  className="rounded-2xl border-4 border-neutral-800 p-3 md:p-3"
>
  <FaFlutter className="text-4xl md:text-5xl text-[#0080ff]" />
</motion.div>

<motion.div variants={iconVariants(4)} initial="initial" animate="animate"
  className="rounded-2xl border-4 border-neutral-800 p-3 md:p-3"
>
  <TbBrandJavascript className="text-4xl md:text-5xl text-yellow-400" />
</motion.div>

<motion.div variants={iconVariants(4.5)} initial="initial" animate="animate"
  className="rounded-2xl border-4 border-neutral-800 p-3 md:p-3"
>
  <RiTailwindCssFill className="text-4xl md:text-5xl text-[#06B6D4]" />
</motion.div>

      </div>
    </section>
  );
};

export default Technologie;
