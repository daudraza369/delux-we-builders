import { clsx } from 'clsx';

export function Button({ variant = 'primary', className, children, ...props }) {
  const base = 'px-8 py-3 rounded-md font-medium transition-all duration-300';
  const variants = {
    primary: 'bg-[linear-gradient(135deg,#D4AF37_0%,#B69121_100%)] text-white hover:shadow-[0_0_20px_rgba(212,175,55,0.15)]',
    secondary: 'bg-white/5 border border-white/10 text-white hover:bg-white/10',
  };
  return (
    <button className={clsx(base, variants[variant], className)} {...props}>
      {children}
    </button>
  );
}
