type TestimonialCardProps = {
  name: string;
  role: string;
  quote: string;
};

const TestimonialCard = ({ name, role, quote }: TestimonialCardProps) => (
  <article className="soft-card h-full p-6">
    <div className="mb-5 flex gap-1 text-[var(--brand)]">
      {Array.from({ length: 5 }).map((_, index) => (
        <span key={index}>★</span>
      ))}
    </div>
    <p className="text-base leading-8 text-stone-700">{quote}</p>
    <div className="mt-6 pt-5">
      <p className="font-display text-xl text-stone-900">{name}</p>
      <p className="text-sm text-stone-500">{role}</p>
    </div>
  </article>
);

export default TestimonialCard;
