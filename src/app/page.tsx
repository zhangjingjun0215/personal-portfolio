import Link from 'next/link';
import { getAllWorks } from '@/lib/works';
import WorkCard from '@/components/WorkCard';

export default function Home() {
  const works = getAllWorks();

  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <section className="mb-24">
        <div className="max-w-2xl">
          <h1 className="mb-6 text-4xl font-semibold tracking-tight text-neutral-900 sm:text-5xl">
            Creative Developer
          </h1>
          <p className="text-lg leading-relaxed text-neutral-600">
            Hi, I&apos;m a developer who loves building beautiful, functional
            digital experiences. I specialize in creating modern web
            applications with clean design and intuitive interactions.
          </p>
          <div className="mt-8 flex gap-4">
            <Link
              href="/works"
              className="inline-flex h-11 items-center justify-center rounded-full bg-neutral-900 px-6 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
            >
              View Works
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-11 items-center justify-center rounded-full border border-neutral-200 bg-white px-6 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-300"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-10 flex items-center justify-between">
          <h2 className="text-2xl font-semibold tracking-tight text-neutral-900">
            Selected Works
          </h2>
          <Link
            href="/works"
            className="text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-900"
          >
            View all →
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {works.slice(0, 6).map((work) => (
            <WorkCard key={work.slug} work={work} />
          ))}
        </div>
      </section>
    </div>
  );
}
