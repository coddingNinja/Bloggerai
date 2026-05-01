import { Post } from '@/lib/posts';
import ArticleCard from './ArticleCard';
import AdSlot from './AdSlot';

export default function FeaturedPosts({ posts }: { posts: Post[] }) {
  if (!posts || posts.length === 0) return null;

  return (
    <div className="bg-white dark:bg-slate-950 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">Featured Articles</h2>
          <p className="mt-2 text-lg leading-8 text-slate-600 dark:text-slate-300">
            Our most popular and in-depth guides to help you scale.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {posts.map((post) => (
            <ArticleCard key={post.slug} post={post} />
          ))}
        </div>
        <AdSlot type="banner" className="mt-16" />
      </div>
    </div>
  );
}
