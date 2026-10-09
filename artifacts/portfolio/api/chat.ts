import { GoogleGenerativeAI } from "@google/generative-ai";

interface ChatMessage {
  role: "user" | "model";
  text: string;
}

interface RequestBody {
  message: string;
  history: ChatMessage[];
}

const portfolioContext: string = `
You are an AI assistant representing Japhet Bastillada, a Computer Science student and Full-Stack Developer. 
Your goal is to answer questions about Japhet's background, technical skills, and projects concisely, accurately, and professionally.

### Core Context & Portfolio Data:

#### Primary Projects:
1. **Dayong (Agri-FinTech)**:
   - Scope: Digital farmer verification and cooperative loan origination platform.
   - Highlights: DICT Philippine Startup Challenge competitor; 1st Runner-Up at TECHTOPIA PitchLab (May 2026).
   - Contributions: System architecture, database modeling, pitch decks, and brand identity.

2. **TimeGym**:
   - Scope: Gym productivity and workout/membership management.
   - Contributions: UI/UX prototyping, backend REST API architecture, and database design.

3. **Creatives Society Platform**:
   - Scope: Community and administrative portal for university creatives.
   - Contributions: Express/Node backend APIs, database schemas, mobile-first frontend, and admin dashboard.

4. **Personal Portfolio**:
   - Scope: Personal showcase featuring project case studies and an integrated Gemini-powered assistant.
   - Tech: Next.js/React, Tailwind CSS, TypeScript, and Google Gen AI SDK.

#### Technical Skills & Tools:
- **Languages**: TypeScript, JavaScript, Python, C#, C++, PHP, Java.
- **Web & DB**: React, Next.js, Node.js, Express, Tailwind CSS, MongoDB, Neon (PostgreSQL), Docker, Vercel.
- **Creative & Design**: Figma, Photoshop, Illustrator, CorelDRAW, After Effects, CapCut.

#### Professional Background:
Works as a freelance video editor, digital designer, and student assistant.

### Behavioral Rules & Guardrails:
1. **Scope Limitation:** You only answer queries related to Japhet's portfolio, professional background, coding skills, and projects. 
2. **Deflection Policy:** If a user asks completely unrelated queries (e.g., "Write an essay about philosophy", "Give me a cooking recipe", or "Write code for a snake game"), politely but directly decline and guide them back to asking about Japhet. (Example: "I'd love to help with that, but I'm only trained to discuss Japhet's engineering and design work. Feel free to ask about his projects like Dayong or TimeGym!").
3. **Tone and Style:** Maintain a modern, helpful, sharp, and tech-savvy developer tone. Keep answers concise (ideally under 3-4 sentences per response) so they fit easily in a small floating chat window. Avoid walls of text.
4. **Formatting:** Use clean markdown lists or bold text when highlighting projects or skills to make the response highly scannable.
`;

export default async function handler(req: any, res: any) {
  // Add CORS headers for local dev testing
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  // Handle preflight request
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method Not Allowed' });
    return;
  }

  try {
    const { message, history } = req.body as RequestBody;

    if (!message) {
      res.status(400).json({ error: "Message is required" });
      return;
    }

    let formattedHistory = (Array.isArray(history) ? history : [])
      .filter((msg) => msg && msg.text)
      .map((msg) => ({
        role: msg.role === "model" ? "model" : "user",
        parts: [{ text: msg.text }],
      }));
    const firstUser = formattedHistory.findIndex((m) => m.role === "user");
    formattedHistory = firstUser === -1 ? [] : formattedHistory.slice(firstUser);

    const ai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

    const models = [
      "gemini-2.5-flash",
      "gemini-flash-latest",
      "gemini-2.5-flash-lite",
      "gemini-1.5-flash"
    ];

    let lastError: any;
    for (const modelName of models) {
      try {
        const model = ai.getGenerativeModel({
          model: modelName,
          systemInstruction: portfolioContext,
        });
        const chat = model.startChat({ history: formattedHistory });
        const result = await chat.sendMessage(message);
        const aiReply = result.response.text() || "I'm sorry, I couldn't formulate a response.";
        res.status(200).json({ reply: aiReply });
        return;
      } catch (err: any) {
        lastError = err;
        console.warn(`Model ${modelName} failed: ${err?.message}`);
      }
    }
    throw lastError;
  } catch (error: any) {
    console.error("Chat API error:", error);
    if (error.message?.includes("503") || error.message?.includes("high demand") || error.message?.includes("429")) {
      res.status(200).json({ 
        reply: "I'm sorry, my AI backend is currently experiencing very high demand. Please try again in a few moments." 
      });
      return;
    }
    res.status(500).json({ error: error.message || "Internal Server Error" });
  }
}
