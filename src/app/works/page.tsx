import { getAllWorks } from '@/lib/works';
import WorkCard from '@/components/WorkCard';

export default function WorksPage() {
  const works = getAllWorks();

  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <section className="mb-16">
        <h1 className="mb-4 text-4xl font-semibold tracking-tight text-neutral-900">
          Works
        </h1>
        <p className="text-lg text-neutral-600">
          A collection of projects I&apos;ve worked on. Each piece represents a
          unique challenge and creative solution.
        </p>
      </section>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {works.map((work) => (
          <WorkCard key={work.slug} work={work} />
        ))}
      </div>
    </div>
  );
}
