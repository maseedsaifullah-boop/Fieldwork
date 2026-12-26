'use client';

import {Check, Menu, Moon, Sun, X} from 'lucide-react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect, useState, type FormEvent, type ReactNode} from 'react';
import {useTheme} from '@/lib/theme';

const NAV_LINKS = [
  {href: '/', label: 'Essays'},
  {href: '/archive', label: 'Archive'},
  {href: '/topics/engineering', label: 'Topics'},
  {href: '/about', label: 'About'},
];

export function SiteLayout({children}: {children: ReactNode}) {
  const {theme, toggleTheme} = useTheme();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [subscribeOpen, setSubscribeOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [emailError, setEmailError] = useState('');

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setSubscribeOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Enter a valid email address.');
      return;
    }
    setEmailError('');
    setSubscribed(true);
    try {
      window.localStorage.setItem('fieldwork-subscribed-email', trimmed);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink dark:bg-night dark:text-night-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      {/* Strict 3-zone Top Bar Contract */}
      <header className="border-b border-rule bg-paper dark:border-night-rule dark:bg-night">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
          <Link
            href="/"
            className="font-display text-[1.3rem] font-semibold tracking-[-0.02em] text-ink whitespace-nowrap shrink-0 dark:text-night-ink"
          >
            Fieldwork
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 text-[14px] font-medium md:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : link.label === 'Topics'
                    ? pathname.startsWith('/topics/')
                    : pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`whitespace-nowrap shrink-0 transition-colors hover:text-ink dark:hover:text-night-ink ${
                    isActive
                      ? 'text-ink underline decoration-ink/40 underline-offset-[6px] dark:text-night-ink dark:decoration-night-ink/40'
                      : 'text-ink-muted dark:text-night-muted'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setSubscribed(false);
                setEmailError('');
                setSubscribeOpen(true);
              }}
              className="hidden bg-accent px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-accent-hover whitespace-nowrap shrink-0 md:inline-flex dark:bg-night-accent dark:text-night dark:hover:bg-night-accent/90"
            >
              Subscribe
            </button>

            <button
              type="button"
              aria-label={
                mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center text-ink md:hidden dark:text-night-ink"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-rule bg-paper px-5 py-4 md:hidden dark:border-night-rule dark:bg-night"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="py-2.5 text-[15px] font-medium text-ink-secondary transition-colors hover:text-ink dark:text-night-secondary dark:hover:text-night-ink"
                >
                  {link.label}
                </Link>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setSubscribed(false);
                  setSubscribeOpen(true);
                }}
                className="mt-3 w-full bg-accent px-4 py-2.5 text-center text-[14px] font-medium text-white dark:bg-night-accent dark:text-night"
              >
                Subscribe
              </button>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <footer className="mt-20 border-t border-rule bg-paper dark:border-night-rule dark:bg-night">
        <div className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8">
          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
            <div className="max-w-sm">
              <Link
                href="/"
                className="font-display text-lg font-semibold tracking-[-0.02em] text-ink dark:text-night-ink"
              >
                Fieldwork
              </Link>
              <p className="mt-2.5 text-[14px] leading-relaxed text-ink-muted dark:text-night-muted">
                An independent journal built with Next.js App Router, MDX essays,
                static generation, dynamic metadata, and next/image optimization.
              </p>
            </div>

            <div className="flex flex-wrap gap-x-12 gap-y-6 text-[13px]">
              <div className="flex flex-col gap-2">
                <p className="font-medium text-ink dark:text-night-ink">Reading</p>
                <Link
                  href="/"
                  className="text-ink-muted transition-colors hover:text-ink dark:text-night-muted dark:hover:text-night-ink"
                >
                  Latest essays
                </Link>
                <Link
                  href="/archive"
                  className="text-ink-muted transition-colors hover:text-ink dark:text-night-muted dark:hover:text-night-ink"
                >
                  Full archive
                </Link>
                <Link
                  href="/topics/engineering"
                  className="text-ink-muted transition-colors hover:text-ink dark:text-night-muted dark:hover:text-night-ink"
                >
                  Engineering
                </Link>
                <Link
                  href="/topics/typography"
                  className="text-ink-muted transition-colors hover:text-ink dark:text-night-muted dark:hover:text-night-ink"
                >
                  Typography
                </Link>
              </div>

              <div className="flex flex-col gap-2">
                <p className="font-medium text-ink dark:text-night-ink">Journal</p>
                <Link
                  href="/about"
                  className="text-ink-muted transition-colors hover:text-ink dark:text-night-muted dark:hover:text-night-ink"
                >
                  About
                </Link>
                <Link
                  href="/colophon"
                  className="text-ink-muted transition-colors hover:text-ink dark:text-night-muted dark:hover:text-night-ink"
                >
                  Colophon
                </Link>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="inline-flex items-center gap-1.5 text-left text-ink-muted transition-colors hover:text-ink dark:text-night-muted dark:hover:text-night-ink"
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Light paper</span>
                    </>
                  ) : (
                    <>
                      <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Dark reading</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-2 border-t border-rule pt-6 text-[12px] text-ink-muted sm:flex-row dark:border-night-rule dark:text-night-muted">
            <span>© 2026 Fieldwork Journal. Built with Next.js and MDX.</span>
            <span>Set in Fraunces, Public Sans, and JetBrains Mono.</span>
          </div>
        </div>
      </footer>

      {subscribeOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="subscribe-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 dark:bg-black/70"
          onClick={() => setSubscribeOpen(false)}
        >
          <div
            className="w-full max-w-md border border-rule bg-paper p-7 dark:border-night-rule dark:bg-night-surface"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="subscribe-dialog-title"
                  className="font-display text-2xl font-medium tracking-[-0.015em] text-ink dark:text-night-ink"
                >
                  Fieldwork dispatch
                </h2>
                <p className="mt-1.5 text-[14px] leading-relaxed text-ink-muted dark:text-night-muted">
                  One quiet email whenever a new essay is published. No sponsors,
                  no tracking pixels.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close subscribe dialog"
                onClick={() => setSubscribeOpen(false)}
                className="p-1 text-ink-muted transition-colors hover:text-ink dark:text-night-muted dark:hover:text-night-ink"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {subscribed ? (
              <div className="mt-6 border border-rule bg-surface p-4 dark:border-night-rule dark:bg-night">
                <div className="flex items-center gap-2 text-sm font-medium text-accent dark:text-night-accent">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Saved locally</span>
                </div>
                <p className="mt-1 text-[13px] leading-relaxed text-ink-secondary dark:text-night-secondary">
                  Thank you — {email} is recorded for this browser preview. No
                  external email was sent.
                </p>
                <button
                  type="button"
                  onClick={() => setSubscribeOpen(false)}
                  className="mt-4 text-[13px] font-medium text-ink underline underline-offset-4 dark:text-night-ink"
                >
                  Return to reading
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mt-6 flex flex-col gap-3"
                noValidate
              >
                <div>
                  <label
                    htmlFor="modal-email"
                    className="mb-1.5 block text-[13px] font-medium text-ink dark:text-night-ink"
                  >
                    Email address
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    autoFocus
                    placeholder="reader@domain.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError('');
                    }}
                    className="w-full border border-rule-strong bg-paper px-3.5 py-2.5 text-[14px] text-ink placeholder:text-ink-muted/70 focus:border-accent focus:outline-none dark:border-night-rule-strong dark:bg-night dark:text-night-ink dark:placeholder:text-night-muted/70 dark:focus:border-night-accent"
                  />
                  {emailError && (
                    <p className="mt-1.5 text-[12px] text-[#8a2b2b] dark:text-[#e59898]">
                      {emailError}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="mt-1 bg-accent px-4 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-accent-hover dark:bg-night-accent dark:text-night dark:hover:bg-night-accent/90"
                >
                  Subscribe to essays
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
