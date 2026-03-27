import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getWorkBySlug, getAllSlugs } from '@/lib/works';
import type { Metadata } from 'next';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) return { title: 'Not Found' };
  return {
    title: work.title,
    description: work.description,
  };
}

export default async function WorkDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);

  if (!work) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <Link
        href="/works"
        className="mb-8 inline-flex items-center gap-2 text-sm text-neutral-500 transition-colors hover:text-neutral-900"
      >
        ← Back to Works
      </Link>

      <article>
        <header className="mb-10">
          <div className="mb-4 flex flex-wrap gap-2">
            {work.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-neutral-100 px-3 py-1 text-sm font-medium text-neutral-600"
              >
                {tag}
              </span>
            ))}
          </div>
          <h1 className="mb-4 text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
            {work.title}
          </h1>
          <p className="text-lg text-neutral-600">{work.description}</p>
        </header>

        <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-2xl bg-neutral-100">
          <Image
            src={work.coverImage}
            alt={work.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 768px"
          />
        </div>

        <div className="prose prose-neutral prose-lg mb-10 max-w-none">
          {work.content.split('\n\n').map((paragraph, index) => (
            <p key={index} className="text-neutral-700">
              {paragraph}
            </p>
          ))}
        </div>

        {(work.links?.live || work.links?.github) && (
          <div className="flex gap-4 border-t border-neutral-200 pt-8">
            {work.links?.live && (
              <a
                href={work.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-full bg-neutral-900 px-6 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
              >
                View Live
              </a>
            )}
            {work.links?.github && (
              <a
                href={work.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-full border border-neutral-200 bg-white px-6 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-300"
              >
                GitHub
              </a>
            )}
          </div>
        )}
      </article>
    </div>
  );
}
