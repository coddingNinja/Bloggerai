export const siteMetadata = {
  title: 'AI Tools Rev',
  description: 'The best AI tools and software reviews for small business owners and solopreneurs.',
  siteUrl: 'https://aitoolsrev.example.com',
  author: 'AI Tools Admin',
  language: 'en-US',
  social: {
    twitter: '@aitoolsrev',
  },
};

export function generateArticleSchema(post: {
  title: string;
  description: string;
  date: string;
  author: string;
  image: string;
  slug: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    image: [`${siteMetadata.siteUrl}${post.image}`],
    datePublished: new Date(post.date).toISOString(),
    author: [{
      '@type': 'Person',
      name: post.author,
    }],
    publisher: {
      '@type': 'Organization',
      name: siteMetadata.title,
      logo: {
        '@type': 'ImageObject',
        url: `${siteMetadata.siteUrl}/logo.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteMetadata.siteUrl}/blog/${post.slug}`,
    },
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${siteMetadata.siteUrl}${item.url}`,
    })),
  };
}
