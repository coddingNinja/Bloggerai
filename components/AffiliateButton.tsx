import Link from 'next/link';

interface AffiliateButtonProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'outline';
}

export default function AffiliateButton({ href, children, className = '', variant = 'primary' }: AffiliateButtonProps) {
  const baseClasses = "inline-flex items-center justify-center px-6 py-3 border text-base font-medium rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 transition-colors";
  
  const variants = {
    primary: "border-transparent text-white bg-brand-600 hover:bg-brand-700",
    secondary: "border-transparent text-brand-700 bg-brand-100 hover:bg-brand-200",
    outline: "border-slate-300 text-slate-700 bg-white hover:bg-slate-50",
  };

  return (
    <Link href={href} target="_blank" rel="noopener noreferrer" className={`${baseClasses} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}
