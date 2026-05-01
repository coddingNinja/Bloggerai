import AdSlot from './AdSlot';
import Link from 'next/link';

export default function Sidebar() {
  return (
    <aside className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">About the Author</h3>
        <p className="text-sm text-slate-600">
          We are a team of tech enthusiasts and business owners dedicated to finding the best tools to streamline your operations.
        </p>
        <Link href="/about" className="mt-4 inline-block text-sm font-medium text-brand-600 hover:text-brand-500">
          Read more &rarr;
        </Link>
      </div>

      <AdSlot type="sidebar" />

      <div className="rounded-2xl border border-slate-200 bg-brand-50 p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900 mb-2">Never Miss an Update</h3>
        <p className="text-sm text-slate-600 mb-4">
          Join 10,000+ founders getting our weekly tool reviews.
        </p>
        <form className="flex flex-col gap-2">
          <input
            type="email"
            placeholder="Email address"
            className="w-full rounded-md border-0 px-3 py-2 text-sm text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-brand-600"
            required
          />
          <button
            type="button"
            className="w-full rounded-md bg-brand-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-500 transition-colors"
          >
            Subscribe
          </button>
        </form>
      </div>
    </aside>
  );
}
