export const metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for AI Tools Rev.',
};

export default function PrivacyPage() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl text-center mb-8">Privacy Policy</h1>
        <div className="prose prose-lg prose-slate mx-auto">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          <h2>1. Information We Collect</h2>
          <p>We may collect personal information that you provide directly to us when you subscribe to our newsletter or contact us.</p>
          <h2>2. How We Use Information</h2>
          <p>We use the information we collect to provide, maintain, and improve our services, as well as to communicate with you.</p>
          <h2>3. Affiliate Disclosure</h2>
          <p>Some of the links on this website are affiliate links. This means that if you click on the link and purchase an item, we may receive an affiliate commission at no extra cost to you.</p>
        </div>
      </div>
    </div>
  );
}
