import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const contentDirectory = path.join(process.cwd(), 'content/articles');

export interface PostFrontmatter {
  title: string;
  description: string;
  date: string;
  author: string;
  category: string;
  image: string;
  featured?: boolean;
  trending?: boolean;
  tags?: string[];
}

export interface Post {
  slug: string;
  frontmatter: PostFrontmatter;
  content: string;
}

export function getPostSlugs(): string[] {
  if (!fs.existsSync(contentDirectory)) {
    return [];
  }
  return fs.readdirSync(contentDirectory).filter(file => file.endsWith('.md'));
}

export function getPostBySlug(slug: string): Post {
  const realSlug = slug.replace(/\.md$/, '');
  const fullPath = path.join(contentDirectory, `${realSlug}.md`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);

  return {
    slug: realSlug,
    frontmatter: data as PostFrontmatter,
    content,
  };
}

export function getAllPosts(): Post[] {
  const slugs = getPostSlugs();
  const posts = slugs
    .map((slug) => getPostBySlug(slug))
    .sort((post1, post2) => (post1.frontmatter.date > post2.frontmatter.date ? -1 : 1));
  return posts;
}

export function getFeaturedPosts(): Post[] {
  return getAllPosts().filter(post => post.frontmatter.featured);
}

export function getTrendingPosts(): Post[] {
  return getAllPosts().filter(post => post.frontmatter.trending);
}

export function getRelatedPosts(currentPost: Post): Post[] {
  const allPosts = getAllPosts();
  return allPosts
    .filter(
      post =>
        post.slug !== currentPost.slug &&
        (post.frontmatter.category === currentPost.frontmatter.category ||
          post.frontmatter.tags?.some(tag => currentPost.frontmatter.tags?.includes(tag)))
    )
    .slice(0, 3);
}
