'use client';

import {Check} from 'lucide-react';
import {useState, type FormEvent} from 'react';

export function NewsletterStrip() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'saved' | 'error'>('idle');

  const handleDispatchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      return;
    }
    setStatus('saved');
    try {
      window.localStorage.setItem('fieldwork-subscribed-email', trimmed);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <section className="mt-8 border border-rule bg-surface p-7 sm:p-10 dark:border-night-rule dark:bg-night-surface">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-6">
          <h2 className="font-display text-[1.6rem] font-medium leading-[1.2] tracking-[-0.015em] text-ink dark:text-night-ink">
            Receive new essays when they are ready
          </h2>
          <p className="mt-2 max-w-[48ch] text-[14.5px] leading-relaxed text-ink-muted dark:text-night-muted">
            About twice a month we share one researched essay on engineering,
            performance, or typography. Plain text, easy to unsubscribe.
          </p>
        </div>

        <div className="lg:col-span-6">
          {status === 'saved' ? (
            <div className="flex items-center gap-2 text-[14px] font-medium text-accent dark:text-night-accent">
              <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Recorded {email} locally for this preview.</span>
            </div>
          ) : (
            <form
              onSubmit={handleDispatchSubmit}
              className="flex flex-col gap-3 sm:flex-row sm:items-center"
              noValidate
            >
              <label htmlFor="home-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="home-newsletter-email"
                type="email"
                placeholder="reader@domain.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === 'error') setStatus('idle');
                }}
                className="flex-1 border border-rule-strong bg-paper px-4 py-2.5 text-[14px] text-ink placeholder:text-ink-muted/70 focus:border-accent focus:outline-none dark:border-night-rule-strong dark:bg-night dark:text-night-ink dark:placeholder:text-night-muted/70 dark:focus:border-night-accent"
              />
              <button
                type="submit"
                className="bg-accent px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-accent-hover whitespace-nowrap shrink-0 dark:bg-night-accent dark:text-night dark:hover:bg-night-accent/90"
              >
                Subscribe
              </button>
            </form>
          )}
          {status === 'error' && (
            <p className="mt-2 text-[12px] text-[#8a2b2b] dark:text-[#e59898]">
              Please enter a valid email address.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
