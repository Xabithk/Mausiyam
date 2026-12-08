import { del } from '@vercel/blob';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  try {
    const url = new URL(req.body && req.body.url);
    if (!url.hostname.endsWith('.blob.vercel-storage.com') || !url.pathname.startsWith('/uploads/')) {
      throw new Error('Not allowed');
    }
    await del(url.toString());
    res.status(200).json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}
