import AffiliateButton from './AffiliateButton';

interface CTASectionProps {
  title: string;
  description: string;
  buttonText: string;
  buttonHref: string;
}

export default function CTASection({ title, description, buttonText, buttonHref }: CTASectionProps) {
  return (
    <div className="bg-slate-900">
      <div className="px-6 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-slate-300">
            {description}
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <AffiliateButton href={buttonHref} variant="primary">
              {buttonText}
            </AffiliateButton>
          </div>
        </div>
      </div>
    </div>
  );
}
