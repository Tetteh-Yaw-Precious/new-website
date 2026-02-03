import { clsx } from 'clsx';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  bordered?: boolean;
  padding?: 'sm' | 'md' | 'lg';
}

const paddings = {
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

export default function Card({
  children,
  className,
  hover = false,
  bordered = false,
  padding = 'lg',
}: CardProps) {
  return (
    <div
      className={clsx(
        'bg-white rounded-3xl shadow-soft transition-all duration-300',
        paddings[padding],
        hover && 'hover:shadow-soft-lg hover:-translate-y-1',
        bordered && 'border border-navy-100',
        className
      )}
    >
      {children}
    </div>
  );
}
