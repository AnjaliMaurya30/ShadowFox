import { ArrowRight, Flame, Gem, Leaf, Package2, Palette } from 'lucide-react';
import { Link } from 'react-router-dom';
import CategoryCard from '../components/home/CategoryCard';
import Hero from '../components/home/Hero';
import NewsletterSection from '../components/home/NewsletterSection';
import TestimonialCard from '../components/home/TestimonialCard';
import ProductCard from '../components/product/ProductCard';
import ProductSkeleton from '../components/product/ProductSkeleton';
import { categoryHighlights, testimonials, whyChooseUs } from '../data/content';
import { useProducts } from '../context/ProductsContext';

const categoryIcons = {
  Candles: Flame,
  Jewelry: Gem,
  'Organic Soaps': Leaf,
  Crochet: Package2,
  'Resin Art': Palette,
};

const HomePage = () => {
  const { products, loading, source, error } = useProducts();

  const heroProduct = products.find((product) => product.featured) ?? products[0] ?? null;
  const bestSellers = products.filter((product) => product.bestSeller).slice(0, 4);
  const newArrivals = products.filter((product) => product.isNew).slice(0, 4);

  return (
    <>
      <Hero featuredProduct={heroProduct} />

      <section className="container-shell pb-16">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.28em] text-stone-400">Featured categories</p>
            <h2 className="text-4xl text-stone-900 sm:text-5xl">Shop by handmade craft.</h2>
          </div>
          <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-deep)]">
            View full catalog
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {categoryHighlights.map((category) => {
            const Icon = categoryIcons[category.name];

            return (
              <CategoryCard
                key={category.name}
                name={category.name}
                tagline={category.tagline}
                description={category.description}
                stat={category.stat}
                icon={Icon}
              />
            );
          })}
        </div>
      </section>

      <section className="container-shell pb-16">
        <div className="card-surface px-6 py-7 sm:px-8 sm:py-8">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.28em] text-stone-400">Best sellers</p>
              <h2 className="text-4xl text-stone-900 sm:text-5xl">Most-loved pieces right now.</h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-stone-500">
              Strong filtering only matters if the products feel worth finding. These customer
              favorites anchor the collection with clear ratings, badges, and price comparison.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {loading && products.length === 0
              ? Array.from({ length: 4 }).map((_, index) => <ProductSkeleton key={index} />)
              : bestSellers.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </section>

      <section className="container-shell pb-16">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.28em] text-stone-400">New arrivals</p>
            <h2 className="text-4xl text-stone-900 sm:text-5xl">Fresh studio drops and giftable finds.</h2>
          </div>
          {source === 'fallback' ? (
            <p className="max-w-xl text-sm leading-7 text-stone-500">
              Showing the curated fallback collection while the live Supabase catalog is unavailable.
              {error ? ` (${error})` : ''}
            </p>
          ) : (
            <p className="max-w-xl text-sm leading-7 text-stone-500">
              Newly added products are sorted for fast discovery, making the shop page feel fresh
              without overwhelming the user.
            </p>
          )}
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {loading && products.length === 0
            ? Array.from({ length: 4 }).map((_, index) => <ProductSkeleton key={index} />)
            : newArrivals.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      <section className="container-shell pb-16">
        <div className="grid gap-5 lg:grid-cols-3">
          {whyChooseUs.map((value) => (
            <article key={value.title} className="soft-card p-6">
              <p className="text-xs uppercase tracking-[0.28em] text-stone-400">Why choose us</p>
              <h3 className="mt-3 text-3xl text-stone-900">{value.title}</h3>
              <p className="mt-4 text-sm leading-7 text-stone-600">{value.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container-shell pb-16">
        <div className="mb-8 space-y-2">
          <p className="text-xs uppercase tracking-[0.28em] text-stone-400">Testimonials</p>
          <h2 className="text-4xl text-stone-900 sm:text-5xl">Shoppers notice the difference in the flow.</h2>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} {...testimonial} />
          ))}
        </div>
      </section>

      <NewsletterSection />
    </>
  );
};

export default HomePage;
