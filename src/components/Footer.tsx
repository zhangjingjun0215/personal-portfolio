import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <p className="text-sm text-neutral-500">
          Built with Next.js
        </p>
        <div className="flex items-center gap-6">
          <Link
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-neutral-500 transition-colors hover:text-neutral-900"
          >
            GitHub
          </Link>
          <Link
            href="mailto:hello@example.com"
            className="text-sm text-neutral-500 transition-colors hover:text-neutral-900"
          >
            Email
          </Link>
        </div>
      </div>
    </footer>
  );
}
