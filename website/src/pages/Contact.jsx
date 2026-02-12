import { useState } from 'react';
import { submitInquiry } from '../api/client';

const SERVICE_OPTIONS = [
  { value: '', label: 'Select a service' },
  { value: 'renovation', label: 'Full Home Renovation' },
  { value: 'remodeling', label: 'Remodeling' },
  { value: 'kitchen', label: 'Kitchen Remodel' },
  { value: 'bathroom', label: 'Bathroom Remodel' },
  { value: 'carpentry', label: 'Custom Carpentry' },
  { value: 'flooring', label: 'Flooring' },
  { value: 'exterior', label: 'Exterior & Siding' },
  { value: 'new-build', label: 'New Construction' },
];

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: '',
  });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setStatus(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      await submitInquiry(formData);
      setStatus('success');
      setFormData({ name: '', email: '', service: '', message: '' });
    } catch (err) {
      setStatus(err.message || 'Failed to send. Please try calling or emailing us directly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-20 min-h-screen bg-background-dark">
      {/* Header */}
      <header className="relative pt-20 pb-12 sm:pt-24 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight mb-6">
          Let&apos;s Build Your{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Dream</span>
        </h1>
        <p className="max-w-3xl mx-auto text-lg text-slate-400 leading-relaxed">
          Ready to start your project? Get in touch with our team of experts for a consultation. We turn blueprints
          into reality.
        </p>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 space-y-24">
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start min-w-0">
          {/* Left: Get in Touch */}
          <div className="space-y-12">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Get in Touch</h2>
              <p className="text-slate-400 text-lg leading-relaxed mb-8">
                Whether you have a question about our services, pricing, or just want to discuss your vision,
                we&apos;re here to help.
              </p>
            </div>
            <div className="space-y-8">
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-full bg-surface-dark flex items-center justify-center border border-slate-700 group-hover:border-primary/50 transition-colors shrink-0">
                  <span className="material-icons-outlined text-primary text-2xl">phone</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Call Us</h3>
                  <p className="text-slate-400 mb-1">Mon-Fri from 8am to 6pm.</p>
                  <a
                    href="tel:+15167902544"
                    className="text-xl font-semibold text-white hover:text-primary transition-colors"
                  >
                    516-790-2544
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-full bg-surface-dark flex items-center justify-center border border-slate-700 group-hover:border-primary/50 transition-colors shrink-0">
                  <span className="material-icons-outlined text-primary text-2xl">mail_outline</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Email Us</h3>
                  <p className="text-slate-400 mb-1">Our friendly team is here to help.</p>
                  <a
                    href="mailto:dluxwebuilder786@gmail.com"
                    className="text-xl font-semibold text-white hover:text-primary transition-colors break-all"
                  >
                    dluxwebuilder786@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-full bg-surface-dark flex items-center justify-center border border-slate-700 group-hover:border-primary/50 transition-colors shrink-0">
                  <span className="material-icons-outlined text-primary text-2xl">location_on</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Visit Us</h3>
                  <p className="text-slate-400 mb-1">Come say hello at our office HQ.</p>
                  <address className="text-xl font-semibold text-white not-italic">
                    1503 Bellmore Ave, North Bellmore, NY 11710
                  </address>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="glass-panel p-6 sm:p-8 md:p-10 rounded-2xl shadow-2xl relative overflow-hidden w-full max-w-full min-w-0">
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
            <h3 className="text-2xl font-bold text-white mb-6 relative z-10">Send us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-slate-300">
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full bg-background-dark/50 border border-slate-700 rounded-lg px-4 py-3 text-base text-white placeholder-slate-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-slate-300">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full bg-background-dark/50 border border-slate-700 rounded-lg px-4 py-3 text-base text-white placeholder-slate-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="service" className="text-sm font-medium text-slate-300">
                  Service Type
                </label>
                <div className="relative">
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full bg-background-dark/50 border border-slate-700 rounded-lg px-4 py-3 text-base text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary appearance-none cursor-pointer transition-all"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value} className="bg-surface-dark">
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                    <span className="material-icons-outlined">expand_more</span>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-slate-300">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project details..."
                  rows={6}
                  className="w-full bg-background-dark/50 border border-slate-700 rounded-lg px-4 py-3 text-base text-white placeholder-slate-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary h-32 resize-none transition-all"
                />
              </div>
              {status === 'success' && (
                <p className="text-green-400 text-sm">Thank you! Your message has been sent. We&apos;ll be in touch soon.</p>
              )}
              {status && status !== 'success' && (
                <p className="text-red-400 text-sm">{status}</p>
              )}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary hover:bg-blue-600 disabled:opacity-50 text-white font-bold py-4 rounded-lg shadow-lg shadow-primary/25 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 group"
              >
                {loading ? 'Sending...' : 'Send Message'}
                <span className="material-icons-outlined group-hover:translate-x-1 transition-transform">send</span>
              </button>
            </form>
          </div>
        </section>

        {/* Google Map Section */}
        <section className="relative w-full h-[500px] rounded-2xl overflow-hidden border border-slate-800 bg-surface-dark">
          <div className="absolute inset-0 bg-slate-800/50">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.168345799984!2d-73.53504368459496!3d40.67825497933566!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c27e05f6e80b4b%3A0x6b8d9f4e4b4b4b4b!2sNorth%20Bellmore%2C%20NY!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
              title="D-Lux We Builders Location"
              className="w-full h-full map-filter opacity-80 border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            <div className="relative flex items-center justify-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full animate-ping absolute" />
              <div className="w-12 h-12 bg-surface-dark border-4 border-primary rounded-full shadow-2xl z-10 flex items-center justify-center text-primary">
                <span className="material-icons-outlined text-2xl">business</span>
              </div>
              <div className="absolute -top-12 bg-surface-dark px-4 py-2 rounded-lg shadow-xl border border-slate-700 whitespace-nowrap">
                <span className="text-white font-bold text-sm">D-Lux We Builders HQ</span>
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-surface-dark rotate-45 border-r border-b border-slate-700" />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
