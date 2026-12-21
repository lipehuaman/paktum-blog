// Copies the header and footer of paktum.ch into src/site, so the blog always has the same ones.
// Run after the navbar or footer changes on the website:  node scripts/sync-site-shell.mjs [path to Paktum-landing]
// Styles need no copy: the blog loads /site/css/base.css and /site/css/about.css from paktum.ch.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const landing = resolve(process.argv[2] || '../Paktum-landing');
const SITE = 'https://www.paktum.ch';
const pages = { de: '/about', en: '/en/about', es: '/es/about' };

const between = (s, from, to) => {
  const a = s.indexOf(from), b = s.indexOf(to, a);
  if (a < 0 || b < 0) throw new Error(`Not found: ${from} … ${to}`);
  return s.slice(a, b + to.length);
};

for (const [lang, page] of Object.entries(pages)) {
  const html = readFileSync(`${landing}${page}.html`, 'utf8');
  const prefix = lang === 'de' ? '' : `/${lang}`;
  const blog = `${SITE}/blog${prefix}`;
  const clean = (s) => {
    // language links point at the translation of the current blog page (filled in by BaseLayout)
    s = s.replace(/<a class="lang-btn"[^>]*data-lang="(\w+)"[^>]*>/g, (tag, l) => tag.replace(/href="[^"]*"/, `href="{{${l}}}"`));
    s = s.replaceAll(`href="${blog}"`, `href="/blog${prefix}"`);
    s = s.replace(/(href|src)="\/(?!\/|blog)([^"]*)"/g, `$1="${SITE}/$2"`);
    // mark Blog as the current section in the header links
    return s.replace(new RegExp(`(<nav class="links".*?)<a href="/blog${prefix}">`, 's'), `$1<a href="/blog${prefix}" aria-current="page">`)
      .replace(`<a class="m-link" href="/blog${prefix}">`, `<a class="m-link" href="/blog${prefix}" aria-current="page">`);
  };
  const header = clean(between(html, '<a class="skip-link"', '</header>'));
  const footer = clean(between(html, '<footer>', '</footer>') + '\n' + between(html.slice(html.indexOf('</footer>')), '<script>', '</script>'));
  if (!header.includes('{{de}}') || !header.includes('aria-current="page"')) throw new Error(`Unexpected header in ${page}`);
  writeFileSync(`src/site/header.${lang}.html`, header + '\n');
  writeFileSync(`src/site/footer.${lang}.html`, footer + '\n');
}
