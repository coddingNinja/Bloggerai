"use client";

import { useSearchParams } from 'next/navigation';
import ArticleCard from './ArticleCard';
import { Post } from '@/lib/posts';

export default function BlogList({ posts }: { posts: Post[] }) {
  const searchParams = useSearchParams();
  const q = searchParams.get('q');
  const category = searchParams.get('category');

  let filteredPosts = posts;

  if (q) {
    const lowerQ = q.toLowerCase();
    filteredPosts = filteredPosts.filter(
      (post) =>
        post.frontmatter.title.toLowerCase().includes(lowerQ) ||
        post.frontmatter.description.toLowerCase().includes(lowerQ) ||
        post.content.toLowerCase().includes(lowerQ)
    );
  }

  if (category) {
    const lowerCat = category.toLowerCase();
    filteredPosts = filteredPosts.filter(
      (post) => post.frontmatter.category.toLowerCase() === lowerCat
    );
  }

  if (filteredPosts.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-lg text-slate-500">No articles found matching your criteria.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
      {filteredPosts.map((post) => (
        <ArticleCard key={post.slug} post={post} />
      ))}
    </div>
  );
}
