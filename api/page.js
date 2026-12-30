// /product/<id> ও /blog/<id> — Facebook/WhatsApp প্রিভিউতে ঠিক নাম ও ছবি দেখাতে meta ট্যাগ বসায়
const fs = require('fs');
const path = require('path');
const { SITE, rows } = require('./_shop');

const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

module.exports = async (req, res) => {
  let html = fs.readFileSync(path.join(process.cwd(), 'index.html'), 'utf8');
  const { type, id } = req.query;
  if (/^[\w-]{1,80}$/.test(id || '')) {
    const blog = type === 'blog';
    const [item] = await rows(blog
      ? `blog_posts?id=eq.${id}&select=title,body,image_url`
      : `products?id=eq.${id}&select=title,work,fabric,price,sale_price,images`);
    if (item) {
      const image = blog ? item.image_url : item.images?.[0];
      // v: ছবি বদলালে Facebook যেন নতুন ছবিটি নেয়
      const version = String(image || '').split('/').pop().slice(0, 40);
      const meta = {
        'og:title': `${item.title} — SIMORINA FASHION`,
        'og:description': blog ? item.body.slice(0, 160) : `৳${item.sale_price ?? item.price} · ${[item.fabric, item.work].filter(Boolean).join(' · ')}`.slice(0, 160),
        'og:url': `${SITE}/${blog ? 'blog' : 'product'}/${id}`,
        ...(image && { 'og:image': `${SITE}/api/og?type=${blog ? 'blog' : 'product'}&id=${id}&v=${encodeURIComponent(version)}` })
      };
      for (const [key, value] of Object.entries(meta)) {
        html = html.replace(new RegExp(`(<meta property="${key}" content=")[^"]*(")`), (_, a, b) => a + esc(value) + b);
      }
      html = html.replace(/<title>[^<]*<\/title>/, () => `<title>${esc(meta['og:title'])}</title>`);
    }
  }
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=60');
  res.status(200).send(html);
};
