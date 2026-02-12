import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getServices } from '../api/client';

const FALLBACK_SERVICES = [
  {
    title: 'Remodeling',
    description:
      'Full-scale renovations transforming existing spaces into modern masterpieces. We handle everything from concept to completion.',
    image: '/images/service-remodeling.jpg',
    icon: 'architecture',
    alt: 'Modern minimalist living room renovation',
    price: 'From $15,000',
  },
  {
    title: 'Carpentry',
    description:
      'Custom woodwork, cabinetry, and structural framing with artisanal detail. Precision cuts for a flawless finish.',
    image: '/images/service-carpentry.jpg',
    icon: 'carpenter',
    alt: 'Custom wooden shelving and carpentry',
    price: 'From $2,500',
  },
  {
    title: 'Flooring',
    description:
      'Luxury hardwood, tile, and stone installation for durable elegance. We lay the foundation for beautiful interiors.',
    image: '/images/service-flooring.jpg',
    icon: 'grid_view',
    alt: 'Luxury marble and tile flooring',
    price: 'From $3/sq ft',
  },
  {
    title: 'MEP Engineering',
    description:
      'Seamless integration of mechanical, electrical, and plumbing systems. Ensuring safety, compliance, and efficiency.',
    image: '/images/service-mep.jpg',
    icon: 'electrical_services',
    alt: 'MEP systems and professional installation',
    price: 'From $5,000',
  },
  {
    title: 'Painting',
    description:
      'Flawless interior and exterior finishes that define the character of a room. Premium paints for lasting vibrancy.',
    image: '/images/service-painting.jpg',
    icon: 'format_paint',
    alt: 'Interior painting and finishes',
    price: 'From $2,000',
  },
];

export function Services() {
  const [services, setServices] = useState(FALLBACK_SERVICES);
  useEffect(() => {
    getServices().then((data) => {
      if (data && data.length) setServices(data);
    });
  }, []);

  return (
    <>
      <header className="relative pt-24 pb-12 lg:pt-32 lg:pb-20 overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6">
            Our <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">Expertise</span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
            Precision construction and premium remodeling services tailored to your vision. We bring architectural
            excellence to every project.
          </p>
        </div>
      </header>

      <main className="flex-grow pb-24 min-w-0 overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map(({ title, description, image, icon, alt, price }) => (
              <Link
                key={title}
                to="/contact"
                className="group relative rounded-xl overflow-hidden h-[380px] sm:h-[420px] lg:h-[450px] cursor-pointer shadow-xl transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 block w-full"
              >
                <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/20 transition-colors duration-500 z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/60 to-transparent opacity-90 z-20" />
                <img
                  src={image}
                  alt={alt}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute bottom-0 left-0 right-0 p-8 z-30 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="w-12 h-12 mb-4 rounded-lg bg-primary/20 backdrop-blur-md flex items-center justify-center text-primary border border-primary/20">
                    <span className="material-icons-outlined">{icon}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                    {title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 transform translate-y-4 group-hover:translate-y-0">
                    {description}
                  </p>
                  <p className="text-primary text-sm font-bold mb-4">{price}</p>
                  <div className="flex items-center text-white text-sm font-semibold group-hover:text-primary transition-colors">
                    <span>Explore {title}</span>
                    <span className="material-icons-outlined text-base ml-1 transform group-hover:translate-x-1 transition-transform">
                      arrow_forward
                    </span>
                  </div>
                </div>
              </Link>
            ))}

            <Link
              to="/contact"
              className="group relative rounded-xl overflow-hidden h-[380px] sm:h-[420px] lg:h-[450px] flex flex-col justify-center items-center bg-surface-dark border border-slate-800 hover:border-primary/50 transition-colors duration-300 w-full"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-surface-dark to-surface-darker z-0" />
              <div className="relative z-10 p-8 text-center max-w-sm">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/40">
                  <span className="material-icons-outlined text-3xl">construction</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Custom Project?</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-8">
                  Don&apos;t see exactly what you need? We specialize in custom builds tailored to unique requirements.
                </p>
                <span className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-primary hover:bg-primary-dark transition-all shadow-lg shadow-primary/20 hover:shadow-primary/40 w-full">
                  Let&apos;s Discuss
                </span>
              </div>
            </Link>
          </div>
        </div>
      </main>

      <section className="relative py-24 bg-surface-darker border-t border-slate-800/50">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -right-20 top-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px]" />
          <div className="absolute -left-20 bottom-0 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[80px]" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">Ready to build your vision?</h2>
          <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto">
            Schedule a consultation with our experts to discuss your project requirements, timeline, and budget.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-primary hover:bg-primary-dark text-white text-lg font-semibold px-8 py-4 rounded-lg shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all transform hover:-translate-y-1"
            >
              Book a Consultation
            </Link>
            <Link
              to="/gallery"
              className="bg-transparent border border-slate-600 hover:border-slate-400 text-slate-300 hover:text-white text-lg font-medium px-8 py-4 rounded-lg transition-all hover:bg-white/5"
            >
              View Our Portfolio
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
