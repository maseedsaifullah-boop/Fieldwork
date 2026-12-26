import type {Metadata} from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Fieldwork — Editorial Notes & Contributors',
  description:
    'Meet the editors behind Fieldwork and learn why every essay is written in plain MDX files under version control.',
  alternates: {canonical: '/about'},
};

const CONTRIBUTORS = [
  {
    name: 'Hannah Lindqvist',
    role: 'Editor & Staff Frontend Engineer',
    location: 'Copenhagen',
    bio: 'Writes about MDX authoring workflows, structured metadata, and long-term maintainability for small editorial engineering teams.',
  },
  {
    name: 'David Okafor',
    role: 'Systems & Performance Writer',
    location: 'London',
    bio: 'Focuses on image delivery pipelines, layout stability, and static site build architecture that stays fast past hundreds of posts.',
  },
  {
    name: 'Tomás Herrera',
    role: 'Typography & Design Systems',
    location: 'Madrid',
    bio: 'Covers variable fonts, optical sizing, reading measure, and keyboard-first accessibility for long-form technical publications.',
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-5 pt-10 sm:px-8 sm:pt-14">
      <header className="max-w-2xl">
        <p className="font-mono text-[11.5px] text-accent dark:text-night-accent">
          About the journal
        </p>
        <h1 className="mt-2 font-display text-[clamp(2.25rem,3.8vw,3.15rem)] font-medium leading-[1.09] tracking-[-0.025em] text-ink dark:text-night-ink">
          Quiet writing about durable web craft
        </h1>
      </header>

      <div className="mt-8 max-w-[66ch] space-y-5 text-[1.05rem] leading-[1.75] text-ink-secondary dark:text-night-secondary">
        <p>
          Fieldwork publishes researched, practical essays for engineers and
          designers who still care how a page feels to read. We avoid release
          chatter, trend forecasts, and sponsor-driven listicles in favor of
          specific notes drawn from shipping real sites.
        </p>
        <p>
          Every article lives as a plain{' '}
          <code className="rounded-[3px] bg-surface px-1.5 py-0.5 font-mono text-[0.86em] text-ink dark:bg-night-surface dark:text-night-ink">
            .mdx
          </code>{' '}
          file alongside its YAML frontmatter. That discipline keeps our archive
          portable, our diffs legible, and our pages fast to compile and load.
        </p>
      </div>

      <section className="mt-16 border-t border-rule pt-10 dark:border-night-rule">
        <h2 className="font-display text-[1.5rem] font-medium tracking-[-0.015em] text-ink dark:text-night-ink">
          Contributors
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-3">
          {CONTRIBUTORS.map((person) => (
            <div
              key={person.name}
              className="border-t border-rule pt-5 dark:border-night-rule"
            >
              <h3 className="font-display text-[1.2rem] font-medium text-ink dark:text-night-ink">
                {person.name}
              </h3>
              <p className="mt-1 text-[12.5px] text-ink-muted dark:text-night-muted">
                {person.role} · {person.location}
              </p>
              <p className="mt-3 text-[14.5px] leading-[1.65] text-ink-secondary dark:text-night-secondary">
                {person.bio}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-14 border-t border-rule pt-8 dark:border-night-rule">
        <p className="text-[14.5px] text-ink-secondary dark:text-night-secondary">
          Curious about the Next.js MDX compiler, image pipeline, or metadata
          schema? Read the{' '}
          <Link
            href="/colophon"
            className="editorial-link font-medium text-accent dark:text-night-accent"
          >
            technical colophon
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
