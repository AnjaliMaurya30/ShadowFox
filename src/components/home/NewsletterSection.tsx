import type { FormEvent } from 'react';
import { ArrowRight, MailCheck } from 'lucide-react';
import { useState } from 'react';

const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim()) {
      return;
    }

    setSubscribed(true);
    setEmail('');
  };

  return (
    <section className="container-shell pb-16">
      <div className="card-surface overflow-hidden px-6 py-8 sm:px-8 sm:py-10 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.95fr] lg:items-center">
          <div className="space-y-4">
            <span className="eyebrow">
              <MailCheck className="h-3.5 w-3.5" />
              Newsletter
            </span>
            <h2 className="section-title max-w-2xl text-stone-900">
              Studio notes, early launches, and artisan gift edits.
            </h2>
            <p className="section-copy max-w-2xl">
              Subscribe for new arrivals, limited-edition drops, care tips, and styling ideas from
              the Craftoria studio.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="soft-card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email address"
              className="field-input min-h-[3.25rem] sm:flex-1"
              aria-label="Email address"
            />
            <button type="submit" className="button-primary whitespace-nowrap">
              Subscribe
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>

        {subscribed ? (
          <p className="mt-4 text-sm font-medium text-[var(--brand-deep)]">
            You’re in. Fresh artisan launches and boutique offers will land in your inbox.
          </p>
        ) : null}
      </div>
    </section>
  );
};

export default NewsletterSection;
