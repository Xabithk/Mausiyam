import { list } from '@vercel/blob';

export default async function handler(req, res) {
  try {
    const out = [];
    let cursor;
    do {
      const r = await list({ prefix: 'uploads/', cursor, limit: 1000 });
      out.push(...r.blobs);
      cursor = r.hasMore ? r.cursor : undefined;
    } while (cursor);
    out.sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt));
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json(out.map(b => ({ url: b.url, downloadUrl: b.downloadUrl, pathname: b.pathname })));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
