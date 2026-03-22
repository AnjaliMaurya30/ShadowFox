import { artisanProfiles, brandValues } from '../data/content';

const AboutPage = () => (
  <section className="container-shell space-y-16">
    <div className="card-surface overflow-hidden px-6 py-8 sm:px-8 sm:py-10 lg:px-12">
      <p className="text-xs uppercase tracking-[0.28em] text-stone-400">About the artisans</p>
      <div className="mt-4 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
        <div className="space-y-4">
          <h1 className="text-5xl text-stone-900 sm:text-6xl">
            A handmade brand shaped by story, craft, and slower materials.
          </h1>
          <p className="max-w-2xl text-sm leading-8 text-stone-600 sm:text-base">
            Craftoria is imagined as a boutique collective where every product feels personal,
            intentional, and finished by a maker who understands both craft and presentation.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {brandValues.map((value) => (
            <div key={value.title} className="rounded-[26px] bg-white/76 p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-stone-400">{value.title}</p>
              <p className="mt-3 text-sm leading-7 text-stone-600">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>

    <div className="grid gap-5 lg:grid-cols-3">
      {artisanProfiles.map((artisan) => (
        <article key={artisan.name} className="soft-card p-6">
          <p className="text-xs uppercase tracking-[0.28em] text-stone-400">{artisan.craft}</p>
          <h2 className="mt-3 text-3xl text-stone-900">{artisan.name}</h2>
          <p className="mt-4 text-sm leading-7 text-stone-600">{artisan.description}</p>
        </article>
      ))}
    </div>

    <div className="soft-card p-6 sm:p-8">
      <p className="text-xs uppercase tracking-[0.28em] text-stone-400">Brand story</p>
      <h2 className="mt-3 text-4xl text-stone-900 sm:text-5xl">Why the store feels boutique instead of generic.</h2>
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <p className="text-sm leading-8 text-stone-600 sm:text-base">
          The visual language leans warm and tactile, using rounded cards, layered surfaces, and
          soft shadows to mirror the hand-finished quality of the products. Typography stays elegant
          and expressive instead of defaulting to generic ecommerce minimalism.
        </p>
        <p className="text-sm leading-8 text-stone-600 sm:text-base">
          On the UX side, product filtering, sorting, wishlist behavior, and checkout flow are all
          intentionally streamlined so the interface supports decision-making without getting in the
          way of the product story.
        </p>
      </div>
    </div>
  </section>
);

export default AboutPage;
