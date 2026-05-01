import { getAllPosts } from '@/lib/posts';
import BlogList from '@/components/BlogList';
import { Suspense } from 'react';
import AdSlot from '@/components/AdSlot';

export const metadata = {
  title: 'Blog',
  description: 'All AI tool reviews and articles.',
};

export default function BlogIndex() {
  const allPosts = getAllPosts();

  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">All Articles</h2>
          <p className="mt-2 text-lg leading-8 text-slate-600">
            Browse our entire library of tool reviews and guides.
          </p>
        </div>
        
        <AdSlot type="banner" className="mt-12" />

        <Suspense fallback={<div className="mt-16 text-center">Loading articles...</div>}>
          <BlogList posts={allPosts} />
        </Suspense>
      </div>
    </div>
  );
}
