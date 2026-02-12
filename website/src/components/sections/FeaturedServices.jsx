import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';

const services = [
  {
    title: 'Interior Remodeling',
    description:
      'Transform your living spaces into modern sanctuaries. We specialize in open-concept layouts, flooring upgrades, and complete aesthetic overhauls.',
    image: '/images/service-interior.jpg',
    icon: 'weekend',
    alt: 'Modern minimalist living room',
  },
  {
    title: 'Kitchen & Bath',
    description:
      'Functionality meets luxury. From custom cabinetry and islands to spa-inspired bathrooms, we create spaces that elevate your daily routine.',
    image: '/images/service-kitchen-bath.jpg',
    icon: 'countertops',
    alt: 'Luxury kitchen with marble countertops',
  },
  {
    title: 'Custom Carpentry',
    description:
      'Bespoke woodwork tailored to your home. We design and install custom shelving, crown molding, decks, and structural framing with precision.',
    image: '/images/service-carpentry.jpg',
    icon: 'construction',
    alt: 'Exterior craftsmanship and stone work',
  },
];

export function FeaturedServices() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const blobY = useTransform(scrollYProgress, [0, 1], ['-10%', '30%']);
  const blobOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0.5]);

  return (
    <section ref={sectionRef} id="services" className="py-24 bg-background-dark relative overflow-hidden">
      <motion.div
        className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 blur-[120px] rounded-full pointer-events-none"
        style={{ y: blobY, opacity: blobOpacity }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-accent-gold font-bold tracking-wider uppercase text-sm mb-2 block">
            Our Expertise
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Mastery in Every Detail</h2>
          <p className="text-slate-400 text-lg">
            We bring precision, art, and durability to every corner of your property through our specialized services.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map(({ title, description, image, icon, alt }) => (
            <Link
              key={title}
              to="/services"
              className="group relative bg-surface-dark rounded-xl overflow-hidden border border-white/5 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 block"
            >
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-surface-dark to-transparent opacity-90 z-10" />
                <img
                  src={image}
                  alt={alt}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-6 right-6 z-20 w-12 h-12 bg-surface-dark/80 backdrop-blur rounded flex items-center justify-center border border-white/10 group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className={`material-icons-outlined text-accent-gold group-hover:text-white`}>
                    {icon}
                  </span>
                </div>
              </div>
              <div className="p-8 relative z-20 -mt-12">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                  {title}
                </h3>
                <p className="text-slate-400 mb-6 line-clamp-3">{description}</p>
                <span className="inline-flex items-center text-sm font-semibold text-accent-gold hover:text-white transition-colors uppercase tracking-wide">
                  Learn More
                  <span className="material-icons-outlined text-base ml-1">arrow_forward</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
