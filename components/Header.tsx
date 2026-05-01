import Link from 'next/link';
import SearchBox from './SearchBox';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-xl font-bold tracking-tight text-brand-600">
            AI Tools Rev
          </Link>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            <Link href="/blog" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Blog</Link>
            <Link href="/blog?category=Marketing" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Marketing</Link>
            <Link href="/blog?category=Productivity" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Productivity</Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <SearchBox />
          <ThemeToggle />
          <Link href="/newsletter" className="hidden sm:inline-flex h-9 items-center justify-center rounded-md bg-brand-600 px-4 text-sm font-medium text-white shadow transition-colors hover:bg-brand-700">
            Subscribe
          </Link>
        </div>
      </div>
    </header>
  );
}
