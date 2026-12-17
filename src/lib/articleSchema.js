// schema.org BlogPosting for a blog article, so search engines and AI assistants
// can read the headline, author and dates without parsing the page.
const SITE = 'https://www.paktum.ch';

const day = (d) => (d ? String(d).slice(0, 10) : undefined);

export function blogPosting({ post, path, lang, modified }) {
  const url = SITE + path;
  const image = post.cover?.filename ? `${post.cover.filename}/m/1200x0` : `${SITE}/og-image.png`;
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.meta_description || post.excerpt || undefined,
    url,
    mainEntityOfPage: url,
    inLanguage: lang,
    image,
    datePublished: day(post.published_date),
    dateModified: day(modified || post.published_date),
    author: post.author
      ? { '@type': 'Person', name: post.author }
      : { '@type': 'Organization', name: 'Paktum', url: SITE },
    publisher: {
      '@type': 'Organization',
      name: 'Paktum',
      url: SITE,
      logo: { '@type': 'ImageObject', url: `${SITE}/og-image.png` },
    },
  };
}
