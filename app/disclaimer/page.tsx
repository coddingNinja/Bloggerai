import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Disclaimer',
  description: 'Affiliate and earnings disclaimer for AI Tools Rev.',
};

export default function DisclaimerPage() {
  return (
    <div className="bg-white dark:bg-slate-950 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-8 prose prose-slate dark:prose-invert">
        <h1>Disclaimer</h1>
        <p>Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
        
        <h2>Affiliate Disclosure</h2>
        <p>
          AI Tools Rev is a participant in various affiliate marketing programs, which means we may get paid commissions on editorially chosen products purchased through our links to retailer sites.
        </p>
        <p>
          When you click on links to various merchants on this site and make a purchase, this can result in this site earning a commission. Affiliate programs and affiliations include, but are not limited to, the Amazon Services LLC Associates Program and various software affiliate networks.
        </p>

        <h2>Information Disclaimer</h2>
        <p>
          The information contained on this website is for general information purposes only. While we endeavor to keep the information up to date and correct, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability with respect to the website or the information, products, services, or related graphics contained on the website for any purpose.
        </p>

        <h2>Professional Advice Disclaimer</h2>
        <p>
          The Site cannot and does not contain business, legal, fitness, health, or other professional advice. The business and software information is provided for general informational and educational purposes only and is not a substitute for professional advice.
        </p>
      </div>
    </div>
  );
}
