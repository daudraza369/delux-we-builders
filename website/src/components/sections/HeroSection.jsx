import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';

export function HeroSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.5], [0, -80]);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 w-full h-full z-0"
        style={{ y: backgroundY }}
      >
        <img
          src="/images/hero.jpg"
          alt="Luxury modern living room interior"
          className="w-full h-full object-cover object-center brightness-[0.45] scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background-dark/30 via-transparent to-background-dark z-10" />
      </motion.div>

      <motion.div
        className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        style={{ opacity: textOpacity, y: textY }}
      >
        <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
          <span className="text-accent-gold text-xs font-bold tracking-widest uppercase">
            Premium Construction & Remodeling
          </span>
        </div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight leading-tight text-shadow">
          Building Your Vision,
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400">
            Refining Your Space.
          </span>
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-slate-300 font-light leading-relaxed">
          Experience the pinnacle of luxury craftsmanship. We transform architectural dreams into tangible, breathtaking realities.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            to="/gallery"
            className="group px-8 py-4 bg-primary text-white text-base font-semibold rounded hover:bg-primary-dark transition-all duration-300 flex items-center gap-2 shadow-xl shadow-primary/20"
          >
            Explore Projects
            <span className="material-icons-outlined text-lg group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          </Link>
          <Link
            to="/contact"
            className="px-8 py-4 bg-transparent border border-white/20 hover:border-white text-white text-base font-semibold rounded backdrop-blur-sm hover:bg-white/5 transition-all duration-300"
          >
            Contact Us
          </Link>
        </div>
      </motion.div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <span className="material-icons-outlined text-white/50 text-3xl">keyboard_arrow_down</span>
      </div>
    </section>
  );
}
