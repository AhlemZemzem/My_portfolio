import { useRef, useEffect,useState} from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {BASE_API_URL, BASE_URL} from "./url.js"


const Certificats = ({ id }) => {
 const sectionRef = useRef(null);
 const titleRef = useRef(null);
  const titleLineRef = useRef(null);
  const [certificats, setCertificats] = useState([]);
  const [ setSelectedcertificat] = useState(null);
  const triggerRef = useRef(null);
  const horizontalRef = useRef (null);


  // FETCH API
  useEffect(() => {
    fetch(`${BASE_API_URL}/certificats`)
      .then((res) => res.json())
      .then((data) => setCertificats(data))
      .catch((err) => console.error("Erreur GET:", err));
  }, []);


useEffect(() => {
  if (certificats.length === 0) return; 

    gsap.registerPlugin(ScrollTrigger);

     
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
    gsap.fromTo(
      triggerRef.current,
      {
        y:100,
        rotateX:20,
        opacity:0,
      },
      {
        y:0,
        rotateX:0,
        opacity:1,
        duration:1,
        ease:"power2.out",
        delay:0.2,
        scrollTrigger:{
          trigger:sectionRef.current,
          start:"top 70%",
          toggleActions:"play none none reverse"
        }
      }
    )
    //Parallax effect for the entire section
    gsap.fromTo(
      sectionRef.current,
      {
        backgroundPosition:"50% 0%",
      },
      {
        backgroundPosition:"50% 100%",
        ease:"none",
        scrollTrigger:{
          trigger:sectionRef.current,
          start:"top bottom",
          end: "bottom top",
          scrub:true,
        }

      }
    )

   //horizontal scrolling
   const  horizontalScroll= gsap.to(".panel",{
    xPercent:-100 *(certificats.length - 1),
    ease:"none",
    scrollTrigger:{
      trigger:triggerRef.current,
      start:"top top",
      end:() => `+=${horizontalRef.current.offsetWidth}`,
      pin:true,
      scrub:1,
      snap:{
        snapTo: 1 / ( certificats.length - 1),
        duration:{main: 0.2, max: 0.3},
        delay: 0.1,
      },
      invalidateOnRefresh:true,

    }

   })
   //image animation
   const panels= gsap.utils.toArray(".panel")
   panels.forEach((panel)=>{
    const image =panel.querySelector(".certif-image")
    const imageTitle =panel.querySelector(".certif-title")

    //create a timeline for each panel
    const t1 = gsap.timeline({
      scrollTrigger:{
        trigger:panel,
        containerAnimation: horizontalScroll,
        start:"left right",
        end:"right left",
        scrub: true,
      }
    })
    //image scale and opacity animation
    t1.fromTo(image, {scale: 0.6, rotate: -20, }, 
      {scale: 1, rotate:1, duration:0.5, })
    //title animation
    if(imageTitle){
      t1.fromTo(imageTitle, {y: 30, },{ y: -100, duration:0.3, }, 0.2)
    }
   })
   
 },[certificats.length]);

  return (
    <section id={id}
    ref={sectionRef}
    className="relative py-20 bg-[#edecec] overflow-hidden"
    >
        {/*section title */}
        <div className="container mx-auto px-4 mb-16 relative z-10">
            <h2 ref={titleRef} className="text-4xl md:text-5xl lg:text-6xl font-bold text-black text-center mb-4">
                Certificats
            </h2>
            <div ref={titleLineRef} className="w-0 h-1 bg-gradient-to-r  from-pink-500 to-purple-500 mx-auto opacity-0">
            </div>
         </div>
         {/* horizontal Scroll Section */}
         <div ref={triggerRef} className="overflow-hidden opacity-0">
          <div ref={horizontalRef} className="horizontal-section flex md:w-[400%] w-[400%]">
            {certificats.map((Certificat) => (
  <div
    key={Certificat.id}
    onClick={() => setSelectedcertificat(Certificat)}
    className="panel relative flex items-center justify-center ">

    {/* IMAGE */}
    <div className=" relative w-full h-full flex flex-col items-center justify-center p-4 sm:p-8 md:p-12">
      <img
        src={`${BASE_URL}/storage/${Certificat.photo_certificat}`}
        alt={Certificat.titre_certificat}
        className="certif-image max-w-full max-h-full rounded-2xl object-cover"
      /> {/* TITLE */}
    <h3 className="certif-title flex items-center gap-3 md:text-3xl text-sm md:font-bold text-black mt-6 z-50 text-nowrap hover:text-gray-400 transition-colors duration-300 cursor-pointer">
      {Certificat.titre_certificat}
    </h3>
    </div>

   
  </div>
))}


          </div>
         </div>


    </section>
  )
}

export default Certificats