import Link from 'next/link';
import { Post } from '@/lib/posts';
import { format, parseISO } from 'date-fns';

export default function ArticleCard({ post }: { post: Post }) {
  const { title, description, date, category } = post.frontmatter;
  const realSlug = post.slug;
  
  return (
    <article className="flex flex-col items-start justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-center gap-x-4 text-xs">
        <time dateTime={date} className="text-slate-500 dark:text-slate-400">
          {format(parseISO(date), 'MMMM d, yyyy')}
        </time>
        <span className="relative z-10 rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1.5 font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700">
          {category}
        </span>
      </div>
      <div className="group relative">
        <h3 className="mt-3 text-lg font-semibold leading-6 text-slate-900 dark:text-slate-100 group-hover:text-slate-600 dark:group-hover:text-slate-300">
          <Link href={`/blog/${realSlug}`}>
            <span className="absolute inset-0" />
            {title}
          </Link>
        </h3>
        <p className="mt-5 line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-400">{description}</p>
      </div>
      <div className="relative mt-8 flex items-center gap-x-4">
        <div className="text-sm leading-6">
          <p className="font-semibold text-slate-900 dark:text-slate-100">
            <span className="absolute inset-0" />
            {post.frontmatter.author}
          </p>
        </div>
      </div>
    </article>
  );
}
