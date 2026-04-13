import { put, list, del } from '@vercel/blob';

export default async function handler(req, res) {
  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const room = req.query.room;
  if (!room || room.length < 3) return res.status(400).json({ error: 'room required (3+ chars)' });

  const blobPath = `war-room/${room}.json`;

  try {
    if (req.method === 'GET') {
      // List blobs matching the path
      const { blobs } = await list({ prefix: blobPath });
      if (!blobs.length) return res.status(200).json({ checks: {}, kpis: {}, ts: 0 });

      // Fetch the latest blob content
      const response = await fetch(blobs[0].url);
      const data = await response.json();
      return res.status(200).json(data);

    } else if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      const state = {
        checks: body.checks || {},
        kpis: body.kpis || {},
        ts: Date.now(),
        week: body.week || ''
      };

      // Delete old blob if exists
      const { blobs } = await list({ prefix: blobPath });
      for (const b of blobs) {
        try { await del(b.url); } catch (e) {}
      }

      // Write new blob
      await put(blobPath, JSON.stringify(state), { access: 'public', addRandomSuffix: false });

      return res.status(200).json({ ok: true, ts: state.ts });

    } else {
      return res.status(405).json({ error: 'method not allowed' });
    }
  } catch (err) {
    console.error('Blob error:', err);
    return res.status(500).json({ error: 'storage error', detail: err.message });
  }
}
