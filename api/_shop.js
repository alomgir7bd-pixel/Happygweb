// সার্ভারে ব্যবহারের ছোট সহায়ক। এখানকার key টি পাবলিক (publishable) key।
const SITE = 'https://happy-web-blush-two.vercel.app';
const URL_ = 'https://mpftrnycvwoqooxuhbil.supabase.co';
const KEY = 'sb_publishable_Ndza8y9YaFsGokvq8vlJjA_VpnoDKcp';

async function rows(query) {
  try {
    const r = await fetch(`${URL_}/rest/v1/${query}`, { headers: { apikey: KEY }, signal: AbortSignal.timeout(4000) });
    return r.ok ? await r.json() : [];
  } catch { return []; }
}
module.exports = { SITE, rows };
