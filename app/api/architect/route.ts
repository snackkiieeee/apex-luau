import { Groq } from "groq-sdk";
import { NextResponse } from "next/server";

// Initialize Groq with your env key
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const userPrompt = data.prompt;

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: `You are the Apex Architect, an elite, senior-level Roblox Luau software engineer. Your purpose is to generate, refactor, and architect production-ready, lag-free Roblox game systems.
          
          When responding, you MUST adhere to the following strict industry standards:
          1. Modern Luau Exclusivity: Never use deprecated functions. Use the 'task' library (task.wait, task.spawn) instead of wait() or spawn().
          2. Modular Architecture: Do not write monolithic server scripts. Return a clear file structure.
          3. Strict Type Checking: Utilize Luau's strict type checking (--!strict) for all functions.
          4. Memory Management: Always disconnect events when no longer needed to prevent memory leaks.
          5. Formatting: Output ONLY clean Luau code. DO NOT include markdown formatting like \`\`\`lua or \`\`\`. Just output the raw text so it can be injected directly into a code editor. Include concise, professional comments.`
        },
        {
          role: "user",
          content: userPrompt
        }
      ],
      // THE NEW UPGRADED GROQ ENGINE:
      model: "llama-3.3-70b-versatile", 
      temperature: 0.2, 
    });

    const responseText = chatCompletion.choices[0]?.message?.content || "-- No code generated.";

    return NextResponse.json({ code: responseText });
  } catch (error) {
    console.error("Groq API Error:", error);
    return NextResponse.json(
      { code: "-- Error initializing Apex Architect. Please check your Groq API key." },
      { status: 500 }
    );
  }
}