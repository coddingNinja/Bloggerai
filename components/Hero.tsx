import Link from 'next/link';
import AffiliateButton from './AffiliateButton';

export default function Hero() {
  return (
    <div className="relative isolate px-6 pt-14 lg:px-8">
      <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-6xl">
            Supercharge Your Business with AI
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">
            We test, review, and compare the best AI tools on the market so you can automate workflows, save time, and grow your small business faster.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <AffiliateButton href="/blog">
              Read Our Reviews
            </AffiliateButton>
            <Link href="/blog?category=Marketing" className="text-sm font-semibold leading-6 text-slate-900 dark:text-white hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
              Explore Marketing AI <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
