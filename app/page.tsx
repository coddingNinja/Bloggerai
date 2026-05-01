import Hero from '@/components/Hero';
import FeaturedPosts from '@/components/FeaturedPosts';
import NewsletterSignup from '@/components/NewsletterSignup';
import { getFeaturedPosts, getAllPosts, getTrendingPosts } from '@/lib/posts';
import ArticleCard from '@/components/ArticleCard';
import AdSlot from '@/components/AdSlot';
import TrendingPosts from '@/components/TrendingPosts';

export default function Home() {
  const featuredPosts = getFeaturedPosts();
  const allPosts = getAllPosts();
  const trendingPosts = getTrendingPosts();
  
  // Exclude featured posts from the latest grid
  const latestPosts = allPosts.filter(post => !post.frontmatter.featured).slice(0, 6);

  return (
    <>
      <Hero />
      
      <AdSlot type="banner" className="mx-auto max-w-7xl px-6 lg:px-8 mt-8" />
      
      <TrendingPosts posts={trendingPosts} />
      
      <FeaturedPosts posts={featuredPosts} />

      <div className="bg-slate-50 dark:bg-slate-900/50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">Latest Articles</h2>
            <p className="mt-2 text-lg leading-8 text-slate-600 dark:text-slate-300">
              Fresh reviews, guides, and tutorials.
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            {latestPosts.map((post) => (
              <ArticleCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </div>

      <NewsletterSignup />
    </>
  );
}
