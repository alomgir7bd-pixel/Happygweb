const { SITE, rows } = require('./_shop');

module.exports = async (req, res) => {
  const [products, posts] = await Promise.all([rows('products?select=id'), rows('blog_posts?select=id&is_published=eq.true')]);
  const paths = ['/', '/product/', '/blog',
    ...['new', 'ready', 'unstitched', 'party', 'kids'].map(k => `/category/${k}`),
    ...products.map(p => `/product/${encodeURIComponent(p.id)}`),
    ...posts.map(p => `/blog/${encodeURIComponent(p.id)}`)];
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=3600');
  res.status(200).send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map(p => `  <url><loc>${SITE}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
};
