export function TestimonialSection() {
  return (
    <section className="py-20 bg-background-dark border-t border-white/5">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <span className="material-icons-outlined text-6xl text-primary/30 mb-6 block">
          format_quote
        </span>
        <p className="text-2xl md:text-3xl text-slate-200 font-light italic leading-relaxed mb-8">
          &ldquo;D-Lux We Builders didn&apos;t just renovate our kitchen; they completely reimagined how we
          use our home. The attention to detail was unlike anything I&apos;ve seen before. Truly world-class.&rdquo;
        </p>
        <div className="flex items-center justify-center gap-4">
          <div className="w-12 h-12 rounded-full bg-slate-700 overflow-hidden flex items-center justify-center text-slate-400 text-lg font-bold">
            J
          </div>
          <div className="text-left">
            <div className="text-white font-bold">Jonathan Sterling</div>
            <div className="text-slate-500 text-sm">Estate Owner, Beverly Hills</div>
          </div>
        </div>
      </div>
    </section>
  );
}
