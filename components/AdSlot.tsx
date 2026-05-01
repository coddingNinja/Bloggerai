interface AdSlotProps {
  className?: string;
  type?: 'banner' | 'sidebar' | 'in-article';
}

export default function AdSlot({ className = '', type = 'banner' }: AdSlotProps) {
  // In a real app, this would integrate with Google AdSense using the <ins> tag
  // e.g., <ins className="adsbygoogle" ... />
  
  const typeClasses = {
    'banner': 'w-full h-[90px] md:h-[250px]',
    'sidebar': 'w-full h-[250px] md:h-[600px]',
    'in-article': 'w-full h-[250px]'
  };

  return (
    <div className={`my-8 flex flex-col items-center justify-center bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded text-slate-400 dark:text-slate-600 ${typeClasses[type]} ${className}`}>
      <span className="text-xs uppercase tracking-widest mb-2 text-slate-300 dark:text-slate-700">Advertisement</span>
      <span className="text-sm">AdSpace Placeholder</span>
    </div>
  );
}
