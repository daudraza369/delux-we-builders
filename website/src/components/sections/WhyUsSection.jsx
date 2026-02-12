import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';

export function WhyUsSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const image1Y = useTransform(scrollYProgress, [0, 0.5, 1], [40, 0, -20]);
  const image2Y = useTransform(scrollYProgress, [0, 0.5, 1], [-20, 0, 40]);

  return (
    <section ref={sectionRef} id="about" className="py-24 bg-surface-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 grid grid-cols-2 gap-4">
            <motion.img
              src="/images/why-us-1.jpg"
              alt="Modern bathroom with freestanding tub"
              className="rounded-lg shadow-lg w-full h-64 object-cover mt-12 hover:-translate-y-2 transition-transform duration-500"
              style={{ y: image1Y }}
            />
            <motion.img
              src="/images/why-us-2.jpg"
              alt="Sleek modern walk-in shower"
              className="rounded-lg shadow-lg w-full h-64 object-cover hover:translate-y-2 transition-transform duration-500"
              style={{ y: image2Y }}
            />
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Redefining the <span className="gold-gradient-text">Art of Building</span>
            </h2>
            <p className="text-slate-400 text-lg mb-6 leading-relaxed">
              At D-Lux We Builders, we believe that your home should be a reflection of your ambition.
              We don&apos;t just build structures; we curate lifestyles. Our team of veteran architects,
              engineers, and craftsmen work in unison to deliver projects that stand the test of time.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start">
                <span className="material-icons-outlined text-primary mr-3 mt-1">check_circle</span>
                <span className="text-slate-300">Uncompromising quality materials sourced globally.</span>
              </li>
              <li className="flex items-start">
                <span className="material-icons-outlined text-primary mr-3 mt-1">check_circle</span>
                <span className="text-slate-300">Transparent timeline and budget management.</span>
              </li>
              <li className="flex items-start">
                <span className="material-icons-outlined text-primary mr-3 mt-1">check_circle</span>
                <span className="text-slate-300">Dedicated project manager for seamless communication.</span>
              </li>
            </ul>
            <Link
              to="/about"
              className="inline-block px-8 py-3 bg-white/5 border border-white/10 hover:bg-primary hover:border-primary text-white font-semibold rounded transition-all duration-300"
            >
              About Our Company
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
