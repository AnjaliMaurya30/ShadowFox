import type { FormEvent } from 'react';
import { ChevronDown, Clock3, Mail, Phone } from 'lucide-react';
import { useState } from 'react';
import { faqItems } from '../data/content';

const ContactPage = () => {
  const [openFaq, setOpenFaq] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setForm({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
  };

  return (
    <section className="container-shell space-y-16">
      <div className="card-surface px-6 py-8 sm:px-8 sm:py-10 lg:px-12">
        <p className="text-xs uppercase tracking-[0.28em] text-stone-400">Contact</p>
        <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_0.95fr] lg:items-start">
          <div className="space-y-4">
            <h1 className="text-5xl text-stone-900 sm:text-6xl">Support that feels as thoughtful as the brand.</h1>
            <p className="max-w-2xl text-sm leading-8 text-stone-600 sm:text-base">
              Contact, FAQ, and support details are kept clear so shoppers can reach out without
              leaving the flow or wondering where to ask for help.
            </p>
          </div>

          <div className="grid gap-4">
            {[
              { icon: Mail, label: 'Email', value: 'hello@craftoria.com' },
              { icon: Phone, label: 'Phone', value: '+1 (415) 555-0128' },
              { icon: Clock3, label: 'Hours', value: 'Mon-Sat, 10am to 6pm' },
            ].map((item) => (
              <div key={item.label} className="rounded-[24px] bg-white/80 p-5">
                <item.icon className="h-5 w-5 text-[var(--brand-deep)]" />
                <p className="mt-4 text-xs uppercase tracking-[0.22em] text-stone-400">{item.label}</p>
                <p className="mt-2 text-lg font-semibold text-stone-900">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_0.95fr]">
        <form onSubmit={handleSubmit} className="soft-card p-6 sm:p-8">
          <h2 className="text-3xl text-stone-900">Send a message</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium text-stone-700">
              <span className="mb-2 block">Name</span>
              <input
                type="text"
                value={form.name}
                onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                className="field-input"
                required
              />
            </label>
            <label className="text-sm font-medium text-stone-700">
              <span className="mb-2 block">Email</span>
              <input
                type="email"
                value={form.email}
                onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                className="field-input"
                required
              />
            </label>
            <label className="text-sm font-medium text-stone-700 sm:col-span-2">
              <span className="mb-2 block">Subject</span>
              <input
                type="text"
                value={form.subject}
                onChange={(event) => setForm((current) => ({ ...current, subject: event.target.value }))}
                className="field-input"
                required
              />
            </label>
            <label className="text-sm font-medium text-stone-700 sm:col-span-2">
              <span className="mb-2 block">Message</span>
              <textarea
                value={form.message}
                onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
                className="field-input min-h-36 resize-none"
                required
              />
            </label>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button type="submit" className="button-primary">
              Send inquiry
            </button>
            {submitted ? (
              <p className="text-sm font-medium text-[var(--brand-deep)]">
                Message received. This demo uses frontend-only form handling.
              </p>
            ) : null}
          </div>
        </form>

        <div className="soft-card p-6 sm:p-8">
          <h2 className="text-3xl text-stone-900">Frequently asked questions</h2>
          <div className="mt-6 space-y-3">
            {faqItems.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div key={faq.question} className="rounded-[22px] bg-white/80">
                  <button
                    type="button"
                    onClick={() => setOpenFaq((current) => (current === index ? -1 : index))}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-semibold text-stone-900">{faq.question}</span>
                    <ChevronDown className={`h-4 w-4 text-stone-400 transition ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen ? <p className="px-5 pb-5 text-sm leading-7 text-stone-600">{faq.answer}</p> : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
