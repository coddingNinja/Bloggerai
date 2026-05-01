export const metadata = {
  title: 'About Us',
  description: 'Learn more about AI Tools Rev and our mission.',
};

export default function AboutPage() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl text-center mb-8">About Us</h1>
        <div className="prose prose-lg prose-slate mx-auto">
          <p>Welcome to AI Tools Rev. Our mission is to help small business owners, freelancers, and entrepreneurs navigate the rapidly changing landscape of artificial intelligence.</p>
          <p>We test, review, and curate the best AI software available so you don&apos;t have to waste time figuring out what works. Whether you need a tool for writing copy, automating emails, or organizing your projects, we have you covered.</p>
        </div>
      </div>
    </div>
  );
}
