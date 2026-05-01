import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="text-xl font-bold tracking-tight text-brand-600">
              AI Tools Rev
            </Link>
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400 max-w-xs">
              Discover the best AI tools for your small business. We test and review software so you can focus on growth.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white tracking-wider uppercase">Categories</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li><Link href="/blog?category=marketing" className="hover:text-brand-600">Marketing AI</Link></li>
              <li><Link href="/blog?category=productivity" className="hover:text-brand-600">Productivity</Link></li>
              <li><Link href="/blog?category=sales" className="hover:text-brand-600">Sales & CRM</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white tracking-wider uppercase">Company</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li><Link href="/about" className="hover:text-brand-600">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-brand-600">Contact</Link></li>
              <li><Link href="/privacy" className="hover:text-brand-600">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-brand-600">Terms & Conditions</Link></li>
              <li><Link href="/disclaimer" className="hover:text-brand-600">Disclaimer</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-slate-200 dark:border-slate-800 pt-8 text-center sm:flex sm:justify-between sm:text-left">
          <p className="text-sm text-slate-500">&copy; {new Date().getFullYear()} AI Tools Rev. All rights reserved.</p>
          <p className="mt-2 text-sm text-slate-500 sm:mt-0">
            Designed for Small Business Owners.
          </p>
        </div>
      </div>
    </footer>
  );
}
