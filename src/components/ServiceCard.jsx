import React, { useRef, useState, useEffect } from "react";
import { motion } from "motion/react";

const ServiceCard = ({ service, index }) => {
  const [visible, setVisible] = useState(false);

  const cardRef = useRef(null);
  const glowRef = useRef(null);
  const rafIdRef = useRef(null);

  const RADIUS = 150; // px
  const EASE = 0.18; // 0..1 smoothing

  const targetRef = useRef({ x: RADIUS, y: RADIUS });
  const currentRef = useRef({ x: RADIUS, y: RADIUS });

  const updateTargetFromEvent = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    targetRef.current.x = e.clientX - rect.left;
    targetRef.current.y = e.clientY - rect.top;
  };

  const animate = () => {
    const current = currentRef.current;
    const target = targetRef.current;

    const dx = target.x - current.x;
    const dy = target.y - current.y;

    current.x += dx * EASE;
    current.y += dy * EASE;

    if (glowRef.current) {
      glowRef.current.style.transform = `translate3d(${current.x - RADIUS}px, ${
        current.y - RADIUS
      }px, 0)`;
    }

    rafIdRef.current = requestAnimationFrame(animate);
  };

  const startAnimation = () => {
    if (!rafIdRef.current) rafIdRef.current = requestAnimationFrame(animate);
  };

  const stopAnimation = () => {
    if (rafIdRef.current) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
  };

  useEffect(() => () => stopAnimation(), []);

  const handleMouseEnter = (e) => {
    updateTargetFromEvent(e);
    currentRef.current = { ...targetRef.current }; // start at cursor
    if (glowRef.current) {
      glowRef.current.style.transform = `translate3d(${
        currentRef.current.x - RADIUS
      }px, ${currentRef.current.y - RADIUS}px, 0)`;
    }
    setVisible(true);
    startAnimation();
  };

  const handleMouseMove = (e) => updateTargetFromEvent(e);
  const handleMouseLeave = () => {
    setVisible(false);
    stopAnimation();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      viewport={{ once: true }}
      ref={cardRef}
      className="
        group relative isolate overflow-hidden max-w-lg m-2 sm:m-4 rounded-xl
        border border-gray-200 dark:border-gray-700
        bg-white dark:bg-gray-900
        shadow-2xl shadow-gray-100 dark:shadow-white/10
        transition-transform duration-200 hover:-translate-y-0.5
      "
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Glow */}
      <div
        ref={glowRef}
        className={`
          pointer-events-none absolute top-0 left-0 w-[300px] h-[300px]
          rounded-full blur-2xl transform-gpu will-change-transform
          transition-opacity duration-300 ease-out
          ${visible ? "opacity-70" : "opacity-0"}
          mix-blend-normal dark:mix-blend-screen
        `}
        // If you prefer the stronger effect and your Tailwind supports it:
        // replace 'dark:mix-blend-screen' with 'dark:mix-blend-plus-lighter'
        style={{ transform: `translate3d(${-RADIUS}px, ${-RADIUS}px, 0)` }}
      >
        <div
          className="
          w-full h-full rounded-full
          bg-gradient-to-r
          from-sky-400 via-indigo-400 to-fuchsia-400
          dark:from-blue-500 dark:via-indigo-500 dark:to-purple-500
        "
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center gap-6 p-6 sm:p-7 md:p-8">
        <div className="bg-gray-100 dark:bg-gray-700 rounded-full">
          <img
            src={service.icon}
            alt={service.title}
            className="size-16 sm:size-20 bg-transparent rounded-full m-2"
          />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 dark:text-gray-50">
            {service.title}
          </h3>
          <p className="text-sm mt-2 text-gray-600 dark:text-gray-300">
            {service.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
