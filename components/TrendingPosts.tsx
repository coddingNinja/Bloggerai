import Link from 'next/link';
import { Post } from '@/lib/posts';
import { TrendingUp } from 'lucide-react';

export default function TrendingPosts({ posts }: { posts: Post[] }) {
  if (!posts || posts.length === 0) return null;

  return (
    <div className="bg-white dark:bg-slate-950 py-12 border-y border-slate-200 dark:border-slate-800">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex items-center gap-2 mb-8">
          <TrendingUp className="h-6 w-6 text-brand-600" />
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">Trending Now</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {posts.slice(0, 4).map((post, index) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex gap-4 items-start">
              <span className="text-4xl font-bold text-slate-200 dark:text-slate-800 group-hover:text-brand-200 transition-colors">
                0{index + 1}
              </span>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-slate-100 group-hover:text-brand-600 transition-colors line-clamp-2">
                  {post.frontmatter.title}
                </h3>
                <p className="text-xs text-slate-500 mt-1">{post.frontmatter.category}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
