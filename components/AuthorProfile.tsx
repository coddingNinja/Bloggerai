export default function AuthorProfile({ name }: { name: string }) {
  return (
    <div className="mt-16 flex flex-col sm:flex-row items-center sm:items-start gap-6 rounded-2xl bg-slate-50 dark:bg-slate-900 p-8 border border-slate-200 dark:border-slate-800">
      <div className="h-20 w-20 flex-shrink-0 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-xl font-bold text-slate-500">
        {name.charAt(0)}
      </div>
      <div className="text-center sm:text-left">
        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{name}</h3>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          The {name} is a team of experts dedicated to reviewing and testing the latest AI tools. Our goal is to help businesses automate and scale efficiently.
        </p>
      </div>
    </div>
  );
}
