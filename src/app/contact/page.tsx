export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-20">
      <h1 className="mb-4 text-4xl font-semibold tracking-tight text-neutral-900">
        Contact
      </h1>
      <p className="mb-12 text-lg text-neutral-600">
        Have a project in mind or just want to say hello? Feel free to reach
        out. I&apos;m always open to discussing new opportunities and
        collaborations.
      </p>

      <form className="space-y-6">
        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-sm font-medium text-neutral-900"
          >
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-100"
            placeholder="Your name"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-medium text-neutral-900"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-100"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label
            htmlFor="message"
            className="mb-2 block text-sm font-medium text-neutral-900"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={6}
            required
            className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-100"
            placeholder="Your message..."
          />
        </div>

        <button
          type="submit"
          className="inline-flex h-12 items-center justify-center rounded-full bg-neutral-900 px-8 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
        >
          Send Message
        </button>
      </form>

      <div className="mt-16 border-t border-neutral-200 pt-8">
        <p className="mb-4 text-sm text-neutral-500">Or reach me directly at:</p>
        <a
          href="mailto:hello@example.com"
          className="text-lg text-neutral-900 underline underline-offset-4 transition-colors hover:text-neutral-600"
        >
          hello@example.com
        </a>
      </div>
    </div>
  );
}
