import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="mb-16 text-4xl font-semibold tracking-tight text-neutral-900">
        About
      </h1>

      <div className="mb-12 flex flex-col items-center gap-8 sm:flex-row">
        <div className="relative h-40 w-40 flex-shrink-0 overflow-hidden rounded-2xl bg-neutral-100">
          <Image
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80"
            alt="Profile"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div>
          <h2 className="mb-2 text-xl font-semibold text-neutral-900">
            Creative Developer
          </h2>
          <p className="text-neutral-600">
            Passionate about building elegant solutions to complex problems.
          </p>
        </div>
      </div>

      <section className="space-y-8">
        <div>
          <h3 className="mb-3 text-lg font-semibold text-neutral-900">
            Background
          </h3>
          <p className="leading-relaxed text-neutral-600">
            With a background in both design and development, I bring a unique
            perspective to every project. I believe that the best digital
            experiences come from the intersection of aesthetics and
            functionality.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-lg font-semibold text-neutral-900">
            Skills & Technologies
          </h3>
          <div className="flex flex-wrap gap-2">
            {[
              'React',
              'Next.js',
              'TypeScript',
              'Node.js',
              'Tailwind CSS',
              'PostgreSQL',
              'MongoDB',
              'Git',
            ].map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-neutral-100 px-4 py-1.5 text-sm font-medium text-neutral-700"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-3 text-lg font-semibold text-neutral-900">
            Interests
          </h3>
          <p className="leading-relaxed text-neutral-600">
            When I&apos;m not coding, you can find me exploring new design trends,
            contributing to open source projects, or learning about emerging
            technologies. I&apos;m always open to new opportunities and
            collaborations.
          </p>
        </div>
      </section>
    </div>
  );
}
