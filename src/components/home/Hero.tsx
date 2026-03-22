import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Product } from '../../types';
import { formatCurrency } from '../../utils/formatters';
import ProductImage from '../ui/ProductImage';

type HeroProps = {
  featuredProduct: Product | null;
};

const Hero = ({ featuredProduct }: HeroProps) => (
  <section className="container-shell pb-14 pt-4 sm:pb-16">
    <div className="card-surface relative overflow-hidden px-6 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-14">
      <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-[radial-gradient(circle_at_top_right,rgba(201,153,137,0.16),transparent_55%)] lg:block" />
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="relative z-10 space-y-7">
          <span className="eyebrow">
            <Sparkles className="h-3.5 w-3.5" />
            Boutique Handmade Brand
          </span>

          <div className="space-y-5">
            <h1 className="section-title max-w-3xl text-stone-900 text-shadow-soft">
              Curated handmade pieces with a softer, more premium shopping experience.
            </h1>
            <p className="section-copy max-w-2xl">
              Craftoria pairs elegant product storytelling with practical ecommerce UX:
              better filtering, faster comparison, warmer visuals, and a checkout flow that feels
              calm from first click to confirmation.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link to="/shop" className="button-primary">
              Explore the shop
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/about" className="button-secondary">
              Meet the artisans
            </Link>
          </div>

          <div className="grid gap-4 text-sm text-stone-600 sm:grid-cols-3">
            <div className="rounded-[24px] border border-white/60 bg-white/55 p-4 backdrop-blur-sm">
              <p className="font-display text-2xl text-stone-900">5</p>
              <p className="mt-1 leading-6">Handmade categories from candles to resin keepsakes.</p>
            </div>
            <div className="rounded-[24px] border border-white/60 bg-white/55 p-4 backdrop-blur-sm">
              <p className="font-display text-2xl text-stone-900">18+</p>
              <p className="mt-1 leading-6">Curated products with sorting, ratings, and gifting filters.</p>
            </div>
            <div className="rounded-[24px] border border-white/60 bg-white/55 p-4 backdrop-blur-sm">
              <p className="font-display text-2xl text-stone-900">3-step</p>
              <p className="mt-1 leading-6">Checkout designed to reduce friction on desktop and mobile.</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-4 top-10 hidden h-20 w-20 rounded-full bg-[rgba(201,153,137,0.24)] blur-2xl sm:block" />
          <div className="soft-card mx-auto max-w-lg overflow-hidden p-4 sm:p-5">
            {featuredProduct ? (
              <>
                <div className="overflow-hidden rounded-[28px]">
                  <ProductImage
                    src={featuredProduct.images[0]}
                    alt={featuredProduct.title}
                    productTitle={featuredProduct.title}
                    productCategory={featuredProduct.category}
                    loading="eager"
                    className="aspect-[4/4.6] w-full object-cover transition duration-700 hover:scale-[1.02]"
                  />
                </div>
                <div className="space-y-3 px-1 pb-1 pt-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.28em] text-stone-400">
                        Featured artisan piece
                      </p>
                      <h2 className="mt-2 text-3xl text-stone-900">{featuredProduct.title}</h2>
                    </div>
                    <span className="rounded-full bg-[rgba(176,108,93,0.12)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--brand-deep)]">
                      {featuredProduct.badge ?? 'Curated'}
                    </span>
                  </div>
                  <p className="text-sm leading-7 text-stone-600">{featuredProduct.shortDescription}</p>
                  <div className="flex items-center justify-between">
                    <p className="font-display text-2xl text-stone-900">
                      {formatCurrency(featuredProduct.price)}
                    </p>
                    <Link
                      to={`/shop/${featuredProduct.id}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-deep)]"
                    >
                      View details
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </>
            ) : (
              <div className="aspect-[4/4.6] animate-pulse rounded-[28px] bg-stone-200/70" />
            )}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
