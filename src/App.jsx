import Spline from "@splinetool/react-spline";
import Header from "./component/Header";
import AboutSection from "./component/aboutsection";
import "./App.css";
import HeroSection from "./component/HeroSection";
import CustomCursor from "./component/CustumCursor";
import Experience from "./component/Experience";
import Certificats from "./component/Certificats";
import FeaturedProjects from "./component/ProjectsSection";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ContactSection from "./component/ContactSection";
import Footer from "./component/footer";

export default function App() {

  useEffect(()=> {
   
    gsap.registerPlugin(ScrollTrigger)
    ScrollTrigger.refresh()
    return () => {
        ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    }
  },[])
  return (
    <div>
      <div className="relative w-full h-screen">
        {/* 🌌 Spline en arrière-plan */}
        <Spline
          //scene=" https://prod.spline.design/I6zs3SskngfwRbvL/scene.splinecode"
          //scene=" https://prod.spline.design/dfx6FMldIJ-ho8t8/scene.splinecode"
          scene="https://prod.spline.design/mELIdXpHHfrdopyR/scene.splinecode"
          className="absolute inset-0 w-full h-full -z-10"
        />

        {/* 📌 Contenu au-dessus */}
        <Header />
        <HeroSection />
        <CustomCursor />
      </div>
      <div>
      <AboutSection id="about-me" />
      <Experience id="experience" />
      <FeaturedProjects id="featured-projects" />
      <Certificats id="certification" />
      <div>
      <ContactSection id="contact" />
      </div>
       <Footer />
     </div>
   
    </div>
  );
}
