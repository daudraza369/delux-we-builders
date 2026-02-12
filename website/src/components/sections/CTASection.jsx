import { Link } from 'react-router-dom';

export function CTASection() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-primary">
      <div
        className="absolute inset-0 opacity-10"
        style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/cubes.png')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary-dark to-primary opacity-90" />
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
          Ready to Build Your Legacy?
        </h2>
        <p className="text-blue-100 text-xl mb-10 max-w-2xl mx-auto">
          Schedule a consultation with our senior architects today. Let&apos;s discuss how we can
          bring your vision to life.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/contact"
            className="px-8 py-4 bg-white text-primary font-bold rounded shadow-xl hover:bg-slate-100 transition-colors transform hover:-translate-y-1"
          >
            Get Free Quote
          </Link>
          <a
            href="tel:5167902544"
            className="px-8 py-4 bg-primary-dark border border-white/20 text-white font-bold rounded shadow-xl hover:bg-primary-dark/80 transition-colors transform hover:-translate-y-1"
          >
            Call (516) 790-2544
          </a>
        </div>
      </div>
    </section>
  );
}
