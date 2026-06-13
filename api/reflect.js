export const config = { runtime: 'edge' };

export default async function handler(req) {
  const { prompt } = await req.json();

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    }
  );

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";

  // Return in the same shape App.jsx already expects
  return new Response(JSON.stringify({ content: [{ type: "text", text }] }), {
    headers: { "Content-Type": "application/json" },
  });
}
