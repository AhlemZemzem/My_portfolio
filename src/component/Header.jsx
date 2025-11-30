import logo from "/image/logo.png";
import { motion, AnimatePresence } from "motion/react";
import { FiGithub, FiLinkedin, FiFacebook, FiMenu, FiX } from "react-icons/fi";
import axios from "axios";
import { useState } from "react";
import {BASE_API_URL} from "./url.js"
export default function Header() {
  //toggle the menu open/close
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);
  //State to track if th )e contact form is open
  const [contactFormOpen, setContactFormOpen] = useState(false);
  const openContactForm = () => setContactFormOpen(true);
  const closeContactForm = () => setContactFormOpen(false);
   const [formData, setFormData] = useState({
      name: '',
      email: '',
      message: ''
    });
    const [statusMessage, setStatusMessage] = useState(null);
    const [submitting, setSubmitting] = useState(false);
  const sections = [
  { name: "About Me", id: "about-me" },
  { name: "Experience", id: "experience" },
  { name: "Featured Projects", id: "featured-projects" },
  { name: "Certification", id: "certification" },
  { name: "Contact", id: "contact" },
];
const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMessage(null);

    try {
      const response = await axios.post(`${BASE_API_URL}/contact`, formData);  
      // Si besoin, ajouter le URL complet ou via un proxy
      setStatusMessage({ type: 'success', text: response.data.message });
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error(error);
      let msg = 'Une erreur est survenue.';
      if (error.response && error.response.data && error.response.data.message) {
        msg = error.response.data.message;
      }
      setStatusMessage({ type: 'error', text: msg });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <header className="absolute w-full z-50 transition-all duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">
        <motion.div
          initial={{ opacity: 0, x: -150 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            type: "spring",
            stiffness: 100,
            damping: 25,
            delay: 0.3,
            duration: 1.2,
          }}
          className="flex items-center"
        >
          <img src={logo} alt="logo" className="my-image" />
        </motion.div>

        {/* desktop animation */}
        <nav className="lg:flex hidden space-x-8">
  {sections.map((item, index) => (
    <motion.a
      key={item.name}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 100,
        damping: 20,
        delay: 0.7 + index * 0.2,
      }}
      className="relative text-gray-800 dark:text-gray-200 
                 font-normal hover:font-bold hover:text-white 
                 transition-all duration-300 rounded-md"
      style={{ textShadow: "0 0 10px white" }}
      href={`#${item.id}`} // ← Lien vers la section
    >
      {item.name}
    </motion.a>
  ))}
</nav>


        {/* Social icons - desktop */}
        <div className="md:flex hidden items-center space-x-4">
          <motion.a
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.3, duration: 0.8 }}
            href="https://github.com/AhlemZemzem"
             target="_blank"
             rel="noopener noreferrer"
            className="relative text-gray-800 dark:text-gray-200 transition-all duration-300 rounded-md hover:text-white"
          >
            <FiGithub className="w-6 h-6 transition-all duration-300 hover:drop-shadow-[0_0_10px_white]" />
          </motion.a>
          <motion.a
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.3, duration: 0.8 }}
            href="https://www.linkedin.com/in/zamzem-ahlem-18333423a/"
              target="_blank"
              rel="noopener noreferrer"
            className="relative text-gray-800 dark:text-gray-200 transition-all duration-300 rounded-md hover:text-white"
          >
            <FiLinkedin className="w-6 h-6 transition-all duration-300 hover:drop-shadow-[0_0_10px_white]" />
          </motion.a>
          <motion.a
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.3, duration: 0.8 }}
            href="https://www.facebook.com/zemzem.ah.lem.2025/?locale=fr_FR"
                target="_blank"
              rel="noopener noreferrer"
            className="relative text-gray-800 dark:text-gray-200 transition-all duration-300 rounded-md hover:text-white"
          >
            <FiFacebook className="w-6 h-6 transition-all duration-300 hover:drop-shadow-[0_0_10px_white]" />
          </motion.a>

          <motion.button
            onClick={openContactForm}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay: 1.6,
              duration: 0.8,
              type: "spring",
              stiffness: 100,
              damping: 15,
            }}
            className="ml-4 px-4 py-2 rounded-xl bg-gradient-to-r from-gray-400  to-gray-100 text-violet-700 font-bold 
               hover:from-violet-700 hover:to-purple-700 hover:text-white transition-all duration-500 "
          >
            Hire Me
          </motion.button>
        </div>
        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <motion.button
            whileTap={{ scale: 0.7 }}
            onClick={toggleMenu}
            className="text-gray-300"
          >
            {isOpen ? (
              <FiX className="h-6 w-6" />
            ) : (
              <FiMenu className="h-6 w-6" />
            )}
          </motion.button>
        </div>
      </div>
      {/*mobile menu */}
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{
          opacity: isOpen ? 1 : 0,
          height: isOpen ? "auto" : 0,
        }}
        transition={{ duration: 0.5 }}
        className="md:hidden overflow-hidden bg-white dark:bg-gray-900 shadow-lg px-4 py-5 space-y-5"
      >
        <nav className="flex flex-col space-y-3">
  {sections.map((item) => (
    <a
      onClick={toggleMenu}
      className="text-gray-300 font-medium py-2 bg-gradient-to-r  font-bold 
               hover:from-violet-700 rounded-lg "
      key={item.name}
      href={`#${item.id}`} // ← Lien vers la section
    >
      {item.name}
    </a>
  ))}
</nav>

        <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex space-x-5">
            <a href="https://github.com/AhlemZemzem">
              <FiGithub className="w-5 h-5 transition-all duration-300 hover:drop-shadow-[0_0_10px_white]" />
            </a>
            <a href="https://www.linkedin.com/in/zamzem-ahlem-18333423a/">
              <FiLinkedin className="w-5 h-5 transition-all duration-300 hover:drop-shadow-[0_0_10px_white]" />
            </a>
            <a href="https://www.facebook.com/zemzem.ah.lem.2025/?locale=fr_FR">
              <FiFacebook className="w-5 h-5 transition-all duration-300 hover:drop-shadow-[0_0_10px_white]" />
            </a>
          </div>
          <button
            onClick={() => {
              toggleMenu();
              openContactForm();
            }}
            className="mt-4 block w-full px-4 py-2 rounded-lg bg-gradient-to-r from-violet-600 to-violet-400 font-bold hover:from-violet-700"
          >
            Contact Me
          </button>
        </div>
      </motion.div>

      {/*contact form */}
      <AnimatePresence>
        {contactFormOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 bg-black/ background-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 30 }}
              transition={{
                type: "spring",
                damping: 30,
                stiffness: 200,
                duration: 0.8,
              }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-xl w-full max-w-md p-6"
            >
              <div className="flex justify-between item-center mb-4">
                <h1 className="text-2xl font-bold text-gray-300">
                  Get In Touch
                </h1>
                <button onClick={closeContactForm}>
                  <FiX className="w-5 h-5 text-gray-300 font-extrabold" />
                </button>
              </div>
              {/*Input forms */}
              <form className=" space-y-4" onSubmit={handleSubmit}>
                <div className="">
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-300 mb-1"
                  >
                    Name
                  </label>
                  <input
                  type="text"
                 id="name"
                 name="name"
                 placeholder="Your Name"
                 onChange={handleChange}
                 value={formData.name}
                className="w-full px-4 py-2 border border-gray-600 rounded-lg bg-gray-700"
                />

                </div>
                <div className="">
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-300 mb-1"
                  >
                    Email
                  </label>
                   <input
                   type="email"
                   id="email"
                   name="email"
                  placeholder="Your Email"
                  onChange={handleChange}
                  value={formData.email}
                  className="w-full px-4 py-2 border border-gray-600 rounded-lg bg-gray-700"
                />

                </div>
                <div className="">
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-300 mb-1"
                  >
                    Message
                  </label>
                 <textarea
                 rows="4"
                 id="message"
                 name="message"
                 placeholder="How can we help you?"
                 onChange={handleChange}
                 value={formData.message}
                 className="w-full px-4 py-2 border border-gray-600 rounded-lg bg-gray-700"
                 />

                </div>
                <motion.button
                  disabled={submitting}
                  type="submit"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className=" w-full px-4 py-2 bg-gradient-to-r from-violet-600 ro-violet-400
              hover:from-violet-700 hover:to-purple-700 transition-all duration-300 rounded-lg
              hover:shadow-lg hover:shadow-violet-600/50"
                >
                 {submitting ? 'Envoi...' : 'Send Message'}
                  Send Message
                </motion.button>
                {statusMessage && (
                <p
                className={`mt-2 text-center font-medium ${
                statusMessage.type === "success" ? "text-green-400" : "text-red-400"
               }`}
               >
               {statusMessage.text}
               </p>
               )}
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
