import type { LucideIcon } from 'lucide-react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ProductCategory } from '../../types';

type CategoryCardProps = {
  name: ProductCategory;
  tagline: string;
  description: string;
  stat: string;
  icon: LucideIcon;
};

const CategoryCard = ({ name, tagline, description, stat, icon: Icon }: CategoryCardProps) => (
  <Link
    to={`/shop?category=${encodeURIComponent(name)}`}
    className="group soft-card flex h-full flex-col justify-between gap-6 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-32px_rgba(80,56,38,0.42)]"
  >
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-[20px] bg-[rgba(176,108,93,0.12)] text-[var(--brand-deep)]">
          <Icon className="h-5 w-5" />
        </div>
        <ArrowUpRight className="h-4 w-4 text-stone-400 transition group-hover:text-[var(--brand-deep)]" />
      </div>
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.24em] text-stone-400">{tagline}</p>
        <h3 className="text-2xl text-stone-900">{name}</h3>
        <p className="text-sm leading-7 text-stone-600">{description}</p>
      </div>
    </div>
    <p className="text-sm font-semibold text-[var(--brand-deep)]">{stat}</p>
  </Link>
);

export default CategoryCard;
