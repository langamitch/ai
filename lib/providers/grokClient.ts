export async function debugWithGrok(code: string) {
  const res = await fetch("https://api.x.ai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.XAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: "grok-2-latest",
      messages: [
        {
          role: "system",
          content: "You are an expert coding debugger. Analyze and fix the code.",
        },
        {
          role: "user",
          content: code,
        },
      ],
    }),
  });

  const data = await res.json();

  return data.choices?.[0]?.message?.content || "";
}
