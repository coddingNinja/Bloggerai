import { getPostBySlug, getAllPosts, getRelatedPosts } from '@/lib/posts';
import { generateArticleSchema } from '@/lib/seo';
import ReactMarkdown from 'react-markdown';
import { notFound } from 'next/navigation';
import { format, parseISO } from 'date-fns';
import Sidebar from '@/components/Sidebar';
import AdSlot from '@/components/AdSlot';
import CTASection from '@/components/CTASection';
import AuthorProfile from '@/components/AuthorProfile';
import ArticleCard from '@/components/ArticleCard';

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  try {
    const post = getPostBySlug(params.slug);
    return {
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      openGraph: {
        title: post.frontmatter.title,
        description: post.frontmatter.description,
        type: 'article',
        publishedTime: new Date(post.frontmatter.date).toISOString(),
        authors: [post.frontmatter.author],
      },
    };
  } catch {
    return {};
  }
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  let post;
  try {
    post = getPostBySlug(params.slug);
  } catch {
    notFound();
  }

  const schema = generateArticleSchema({
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    date: post.frontmatter.date,
    author: post.frontmatter.author,
    image: post.frontmatter.image,
    slug: post.slug,
  });

  const relatedPosts = getRelatedPosts(post);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      
      <div className="bg-white px-6 py-16 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex gap-x-12">
            <article className="mx-auto max-w-3xl lg:w-2/3">
              <header className="mb-10 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-x-4 text-sm mb-6">
                  <time dateTime={post.frontmatter.date} className="text-slate-500">
                    {format(parseISO(post.frontmatter.date), 'MMMM d, yyyy')}
                  </time>
                  <span className="rounded-full bg-brand-50 px-3 py-1.5 font-medium text-brand-600">
                    {post.frontmatter.category}
                  </span>
                </div>
                <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                  {post.frontmatter.title}
                </h1>
                <p className="mt-4 text-lg text-slate-600">
                  By {post.frontmatter.author}
                </p>
              </header>

              <AdSlot type="in-article" className="mb-10" />

              <div className="prose prose-lg prose-slate prose-a:text-brand-600 hover:prose-a:text-brand-500 max-w-none">
                <ReactMarkdown>{post.content}</ReactMarkdown>
              </div>

              <AdSlot type="in-article" className="mt-10" />
              
              <AuthorProfile name={post.frontmatter.author} />

              {relatedPosts.length > 0 && (
                <div className="mt-16 pt-10 border-t border-slate-200 dark:border-slate-800">
                  <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 mb-8">Related Articles</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {relatedPosts.map((relatedPost) => (
                      <ArticleCard key={relatedPost.slug} post={relatedPost} />
                    ))}
                  </div>
                </div>
              )}
            </article>

            <div className="hidden lg:block lg:w-1/3">
              <div className="sticky top-24">
                <Sidebar />
              </div>
            </div>
          </div>
        </div>
      </div>

      <CTASection 
        title="Ready to Automate Your Business?"
        description="Join thousands of small business owners using AI to save 10+ hours a week."
        buttonText="Get Started for Free"
        buttonHref="/newsletter"
      />
    </>
  );
}
