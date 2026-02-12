import { Link } from 'react-router-dom';

export function About() {
  return (
    <div className="pt-20 min-h-screen min-w-0 bg-background-dark">
      <header className="relative pt-20 pb-12 sm:pt-24 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight mb-6">
          Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Story</span>
        </h1>
        <p className="max-w-3xl mx-auto text-lg text-slate-400 leading-relaxed">
          Building trust through transparency and superior craftsmanship. We don&apos;t just renovate spaces; we
          redefine the way you live in them.
        </p>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 space-y-24 overflow-x-hidden">
        {/* Crafting Excellence */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Crafting <span className="text-primary">Excellence</span>
            </h2>
            <div className="space-y-4 text-slate-300 leading-relaxed text-lg">
              <p>
                Founded on the principles of integrity and innovation, D-Lux We Builders has grown from a local
                carpentry shop into a premier construction firm serving North Bellmore and the greater Long Island
                area.
              </p>
              <p>
                Our journey began with a simple belief: that every home deserves a touch of luxury. Whether it&apos;s a
                bespoke kitchen renovation or a complete exterior overhaul, we approach every project with the same
                level of dedication and detail-oriented focus.
              </p>
              <p className="text-slate-400">
                We collaborate closely with architects and designers to ensure that your vision is not just met, but
                exceeded. Our team of skilled artisans brings decades of combined experience to every job site.
              </p>
            </div>
            <div className="pt-4">
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 text-primary font-bold hover:text-blue-400 transition-colors"
              >
                View Our Portfolio
                <span className="material-icons-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          </div>
          <div className="relative group gallery-card rounded-xl overflow-hidden bg-surface-dark shadow-2xl max-w-full">
            <div className="aspect-[4/3] w-full relative overflow-hidden">
              <img
                alt="Modern kitchen renovation"
                className="w-full h-full object-cover transition-transform duration-700 ease-out max-w-full"
                src="/images/about-kitchen.jpg"
              />
              <div className="overlay absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 transition-opacity duration-300 flex flex-col justify-end p-8">
                <span className="text-primary text-xs font-bold uppercase tracking-wider mb-2">Process</span>
                <h3 className="text-white text-2xl font-bold">Planning & Design</h3>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Our <span className="text-primary">Values</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              The pillars that support every structure we build.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-surface-dark/50 border border-slate-800 rounded-xl p-8 hover:border-primary/50 transition-colors group">
              <div className="mb-6 inline-block">
                <span className="px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide border border-primary text-primary bg-primary/10">
                  Precision
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors">
                Exact Standards
              </h3>
              <p className="text-slate-400 leading-relaxed">
                We believe that true luxury lies in the details. From the perfect miter joint to the seamless tile
                transition, our precision is our signature. We measure twice, cut once, and inspect everything.
              </p>
            </div>
            <div className="bg-surface-dark/50 border border-slate-800 rounded-xl p-8 hover:border-primary/50 transition-colors group">
              <div className="mb-6 inline-block">
                <span className="px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide border border-primary text-primary bg-primary/10">
                  Quality
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors">
                Premium Materials
              </h3>
              <p className="text-slate-400 leading-relaxed">
                A great design demands great materials. We source only high-grade lumber, stone, and fixtures to
                ensure longevity and aesthetic appeal. We don&apos;t cut corners on the things you can&apos;t see.
              </p>
            </div>
            <div className="bg-surface-dark/50 border border-slate-800 rounded-xl p-8 hover:border-primary/50 transition-colors group">
              <div className="mb-6 inline-block">
                <span className="px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide border border-primary text-primary bg-primary/10">
                  Vision
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors">
                Client Focus
              </h3>
              <p className="text-slate-400 leading-relaxed">
                Your dream is our blueprint. We listen intently to your needs and desires, translating them into
                architectural reality. Our transparent communication keeps you involved at every step.
              </p>
            </div>
          </div>
        </section>

        {/* Led by Passion */}
        <section className="bg-surface-dark rounded-2xl p-8 md:p-12 relative overflow-hidden border border-slate-800">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
            <div className="order-2 md:order-1 relative group gallery-card rounded-xl overflow-hidden h-96">
              <img
                alt="Lead builder working on site"
                className="w-full h-full object-cover transition-transform duration-700 ease-out"
                src="/images/about-exterior.jpg"
              />
              <div className="overlay absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 transition-opacity duration-300 flex flex-col justify-end p-8">
                <h3 className="text-white text-xl font-bold">On Site</h3>
                <p className="text-slate-300 text-sm">Monitoring progress daily</p>
              </div>
            </div>
            <div className="order-1 md:order-2 space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Led by <span className="text-primary">Passion</span>
              </h2>
              <p className="text-slate-300 leading-relaxed text-lg">
                Our team is composed of licensed contractors, certified architects, and master carpenters. We are a
                family of builders who take immense pride in leaving a legacy of beautiful homes across New York.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <div className="bg-background-dark px-6 py-3 rounded-lg border border-slate-700">
                  <span className="block text-2xl font-bold text-white">15+</span>
                  <span className="text-xs text-slate-400 uppercase tracking-wider">Years Experience</span>
                </div>
                <div className="bg-background-dark px-6 py-3 rounded-lg border border-slate-700">
                  <span className="block text-2xl font-bold text-white">200+</span>
                  <span className="text-xs text-slate-400 uppercase tracking-wider">Projects Completed</span>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        </section>
      </main>
    </div>
  );
}
