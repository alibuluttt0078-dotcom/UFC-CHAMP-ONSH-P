// pages/api/support.js

// Gemini / Vertex AI integration for support chat (example).
// Requires env vars:
// VERTEX_PROJECT_ID, VERTEX_LOCATION (eg. 'us-central1'), GEMINI_MODEL (eg. 'gemini-1.5' or 'models/gemini-1.5'), and either VERTEX_API_KEY (quick) OR GOOGLE_APPLICATION_CREDENTIALS (service account).

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ message: 'Method not allowed' });

  const { message, history } = req.body;
  if (!message) return res.status(400).json({ message: 'Message required' });

  const projectId = process.env.VERTEX_PROJECT_ID;
  const location = process.env.VERTEX_LOCATION || 'us-central1';
  const model = process.env.GEMINI_MODEL || 'gemini-1.5';
  const apiKey = process.env.VERTEX_API_KEY; // Optional quick method

  if (!projectId) return res.status(500).json({ message: 'VERTEX_PROJECT_ID not set in env' });

  // Build endpoint URL. NOTE: Confirm model resource name in your Google Cloud console if you use a different full name.
  const baseUrl = `${location}-aiplatform.googleapis.com`;
  const url = `https://${baseUrl}/v1/projects/${projectId}/locations/${location}/models/${encodeURIComponent(model)}:predict`;

  // Build input. If you want to pass conversation history, include it in the instances.
  const inputText = history && Array.isArray(history)
    ? [...history.map(h => `${h.from}: ${h.text}`), `user: ${message}`].join('\n')
    : message;

  const body = {
    instances: [
      { content: inputText }
    ],
    parameters: {
      temperature: 0.2,
      maxOutputTokens: 512
    }
  };

  try {
    let vertexResp;
    // Option A: API Key (quick, less secure). Append ?key=API_KEY
    if (apiKey) {
      const resp = await fetch(`${url}?key=${encodeURIComponent(apiKey)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      vertexResp = await resp.json();
    } else {
      // Option B: Service account token (recommended for production)
      // Uses GOOGLE_APPLICATION_CREDENTIALS env var and google-auth-library to obtain access token.
      const { GoogleAuth } = await import('google-auth-library');
      const auth = new GoogleAuth({
        scopes: ['https://www.googleapis.com/auth/cloud-platform']
      });
      const client = await auth.getClient();
      const accessTokenObj = await client.getAccessToken();
      const accessToken = accessTokenObj?.token || accessTokenObj;
      const resp = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify(body)
      });
      vertexResp = await resp.json();
    }

    // Parse reply — Vertex responses can vary by model/version. Try common shapes.
    let reply = null;
    if (vertexResp.predictions && vertexResp.predictions.length > 0) {
      const p = vertexResp.predictions[0];
      reply = p?.content?.[0]?.text || p?.text || JSON.stringify(p);
    } else if (vertexResp[0]) {
      const p = vertexResp[0];
      reply = p?.content?.[0]?.text || p?.text || JSON.stringify(p);
    } else if (vertexResp.generatedText) {
      reply = vertexResp.generatedText;
    } else if (vertexResp?.candidates && vertexResp.candidates[0]) {
      reply = vertexResp.candidates[0].content || JSON.stringify(vertexResp.candidates[0]);
    } else {
      // Fallback: return whole response for debugging
      reply = JSON.stringify(vertexResp);
    }

    res.status(200).json({ reply });
  } catch (err) {
    console.error('Vertex error', err);
    res.status(500).json({ message: 'Vertex error: ' + (err.message || String(err)) });
  }
}
