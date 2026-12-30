// শেয়ার প্রিভিউর ছবি: WhatsApp/Facebook/Messenger-এর জন্য ছোট JPEG বানিয়ে দেয়
// /api/og            → হোমপেজ (প্রথম ব্যানার)
// /api/og?type=product&id=...  বা  type=blog
const sharp = require('sharp');
const { SITE, rows } = require('./_shop');
const MAX_BYTES = 300 * 1024;

async function source(type, id) {
  if (/^[\w-]{1,80}$/.test(id || '')) {
    if (type === 'blog') return (await rows(`blog_posts?id=eq.${id}&select=image_url`))[0]?.image_url;
    return (await rows(`products?id=eq.${id}&select=images`))[0]?.images?.[0];
  }
  return (await rows('hero_banners?is_active=eq.true&select=image_url&order=sort_order&limit=1'))[0]?.image_url;
}

module.exports = async (req, res) => {
  try {
    const image = await source(req.query.type, req.query.id);
    if (!image) throw new Error('no image');
    const got = await fetch(new URL(image, `${SITE}/`), { signal: AbortSignal.timeout(6000) });
    if (!got.ok) throw new Error(`image ${got.status}`);
    const input = Buffer.from(await got.arrayBuffer());
    let output;
    for (const quality of [82, 70, 58, 46]) {
      output = await sharp(input).rotate().flatten({ background: '#ffffff' })
        .resize(1200, 1200, { fit: 'inside', withoutEnlargement: true }).jpeg({ quality }).toBuffer();
      if (output.length <= MAX_BYTES) break;
    }
    res.setHeader('Content-Type', 'image/jpeg');
    res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=86400');
    res.status(200).send(output);
  } catch (e) {
    console.error(e);
    res.setHeader('Cache-Control', 'no-store');
    res.redirect(302, `${SITE}/assets/images/brand/logo.png`);
  }
};
