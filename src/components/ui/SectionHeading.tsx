import { clsx } from 'clsx';
import Badge from './Badge';

interface SectionHeadingProps {
  badge?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export default function SectionHeading({
  badge,
  title,
  description,
  align = 'center',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={clsx(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {badge && (
        <Badge variant="teal" className="mb-4">
          {badge}
        </Badge>
      )}
      <h2 className="font-display text-display-sm md:text-display-md font-bold text-navy-900 text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-lg text-navy-600 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
