import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function StatsBar() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'center center'],
  });

  const y = useTransform(scrollYProgress, [0, 0.8], [80, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  return (
    <div ref={containerRef} className="relative z-30 -mt-16 max-w-6xl mx-auto px-4">
      <motion.div
        className="bg-surface-dark/80 backdrop-blur-md border border-white/5 rounded-xl shadow-2xl p-8 md:p-12"
        style={{ y, opacity }}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/10">
          <div className="text-center px-4 pt-4 md:pt-0">
            <div className="text-4xl md:text-5xl font-bold text-white mb-2">15+</div>
            <div className="text-primary text-sm font-bold uppercase tracking-wider mb-2">Years of Excellence</div>
            <p className="text-slate-400 text-sm">Delivering quality craftsmanship consistently.</p>
          </div>
          <div className="text-center px-4 pt-4 md:pt-0">
            <div className="text-4xl md:text-5xl font-bold text-white mb-2">50+</div>
            <div className="text-primary text-sm font-bold uppercase tracking-wider mb-2">Projects Completed</div>
            <p className="text-slate-400 text-sm">From luxury homes to commercial marvels.</p>
          </div>
          <div className="text-center px-4 pt-4 md:pt-0">
            <div className="text-4xl md:text-5xl font-bold text-white mb-2">100%</div>
            <div className="text-primary text-sm font-bold uppercase tracking-wider mb-2">Client Satisfaction</div>
            <p className="text-slate-400 text-sm">Our reputation is built on your happiness.</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
