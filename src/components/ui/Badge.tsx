import { clsx } from 'clsx';

type BadgeVariant = 'teal' | 'coral' | 'navy' | 'outline';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variants: Record<BadgeVariant, string> = {
  teal: 'bg-teal-100 text-teal-700',
  coral: 'bg-coral-100 text-coral-700',
  navy: 'bg-navy-100 text-navy-700',
  outline: 'border border-navy-200 text-navy-600',
};

export default function Badge({ variant = 'teal', children, className }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
