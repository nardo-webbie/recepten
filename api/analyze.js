export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { url } = req.body || {};
  if (!url) return res.status(400).json({ error: 'URL is verplicht.' });

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: 'ANTHROPIC_API_KEY is niet ingesteld. Voeg deze toe als Vercel environment variable.'
    });
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-beta': 'web-search-2025-03-05'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 2000,
        tools: [{ type: 'web_search_20250305', name: 'web_search' }],
        system: 'Je bent een recept-extractor. Bezoek de gegeven URL via web search en haal het complete recept op. Reageer ALLEEN met een geldig JSON-object, geen markdown, geen uitleg.',
        messages: [{
          role: 'user',
          content: `Haal het recept op van deze URL: ${url}

Retourneer UITSLUITEND dit JSON-formaat (geen markdown, geen uitleg):
{
  "title": "naam van het gerecht",
  "description": "1-2 zinnen beschrijving",
  "servings": "bijv. 4 personen",
  "prepTime": "bijv. 15 min",
  "cookTime": "bijv. 30 min",
  "totalTime": "bijv. 45 min",
  "difficulty": "Makkelijk of Gemiddeld of Moeilijk",
  "cuisine": "bijv. Italiaans",
  "source": "${url}",
  "ingredients": [
    { "amount": "200", "unit": "g", "name": "bloem" }
  ],
  "steps": [
    "Stap 1 omschrijving.",
    "Stap 2 omschrijving."
  ],
  "tags": ["pasta", "vegetarisch"],
  "image": "URL naar hoofdafbeelding of null"
}

Als er geen recept gevonden wordt: {"error": "Geen recept gevonden op deze pagina."}`
        }]
      })
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      return res.status(502).json({ error: `Anthropic API fout: ${err.error?.message || response.status}` });
    }

    const data = await response.json();
    const text = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('');
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) return res.status(422).json({ error: 'Kon geen recept herkennen op deze pagina.' });

    let recipe;
    try { recipe = JSON.parse(match[0]); }
    catch { return res.status(422).json({ error: 'Recept kon niet worden verwerkt.' }); }

    if (recipe.error) return res.status(422).json({ error: recipe.error });

    recipe.id = `r_${Date.now()}_${Math.random().toString(36).slice(2,7)}`;
    recipe.extractedAt = new Date().toISOString();

    return res.status(200).json(recipe);
  } catch (e) {
    console.error('Analyze error:', e);
    return res.status(500).json({ error: e.message || 'Analyse mislukt. Probeer opnieuw.' });
  }
}
