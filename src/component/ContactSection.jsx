import React, { useState } from 'react';
import axios from "axios";
import { motion } from "framer-motion";
import Spline from "@splinetool/react-spline";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {BASE_API_URL} from "./url.js"

const ContactSection = ({ id }) => {
  const sectionRef = useRef(null);
  const introRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [statusMessage, setStatusMessage] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    gsap.fromTo(
      introRef.current,
      { y: 100, opacity: 0, filter: "blur(10px)" },
      {
        y: 0,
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
  }, []);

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
    <section id={id}
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center py-20 px-5"
    >
      <div className="absolute inset-0 w-full h-full overflow-hidden -z-10">
        <Spline
          scene="https://prod.spline.design/dfx6FMldIJ-ho8t8/scene.splinecode"
          className="w-full h-full"
        />
      </div>

      <div
        ref={introRef}
        className="relative w-full max-w-2xl bg-gradient-to-r rounded-2xl p-6 md:p-10 shadow-xl"
      >
        <h1 className='text-center text-4xl font-bold mb-6 text-white'>Contact</h1>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name" className="block text-sm font-bold text-white mb-1">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Your Name"
              className="w-full px-4 py-2 border border-gray-400 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 bg-white"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-bold text-white mb-1">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Your Email"
              className="w-full px-4 py-2 border border-gray-400 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 bg-white"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-bold text-white mb-1">
              Message
            </label>
            <textarea
              rows="4"
              id="message"
              name="message"
              placeholder="How can we help you?"
              className="w-full px-4 py-2 border border-gray-400 text-black rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 bg-white"
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>

          <motion.button
            type="submit"
            disabled={submitting}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="w-full px-4 py-2 bg-gradient-to-r from-blue-500 to-green-400 transition-all duration-300 rounded-lg hover:shadow-lg hover:shadow-blue-300 text-white font-medium"
          >
            {submitting ? 'Envoi...' : 'Send Message'}
          </motion.button>
        </form>

        {statusMessage && (
          <p className={`mt-4 text-center font-medium ${statusMessage.type === 'success' ? 'text-green-400' : 'text-red-400'}`}>
            {statusMessage.text}
          </p>
        )}
      </div>
    </section>
  );
};

export default ContactSection;
