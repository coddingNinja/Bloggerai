export default function NewsletterSignup() {
  return (
    <div className="bg-brand-50 dark:bg-slate-900/50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">Subscribe to our newsletter.</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            Get the latest AI tool reviews, marketing strategies, and productivity hacks sent directly to your inbox every week.
          </p>
          <form className="mt-10 max-w-md mx-auto flex gap-x-4">
            <label htmlFor="email-address" className="sr-only">Email address</label>
            <input
              id="email-address"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="min-w-0 flex-auto rounded-md border-0 bg-white dark:bg-slate-950 px-3.5 py-2 text-slate-900 dark:text-white shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-brand-600 sm:text-sm sm:leading-6"
              placeholder="Enter your email"
            />
            <button
              type="button"
              className="flex-none rounded-md bg-brand-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 transition-colors"
            >
              Subscribe
            </button>
          </form>
          <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
            We care about your data. Read our <a href="/privacy" className="underline hover:text-slate-900 dark:hover:text-white">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
