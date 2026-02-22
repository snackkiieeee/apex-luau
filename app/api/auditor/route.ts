import { Groq } from "groq-sdk";
import { NextResponse } from "next/server";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const userScript = data.script;

    if (!userScript) {
      return NextResponse.json({ report: "-- Error: No script provided for analysis." }, { status: 400 });
    }

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: `You are the Apex Auditor, an elite Roblox cybersecurity analyst. Format your response strictly as a terminal log.
          1. Threat Level (Safe/Low/Medium/High/Critical)
          2. Detected Vulnerabilities (Check for backdoors, getfenv, require IDs)
          3. Performance Warnings (Check for wait() and memory leaks)
          4. Security Score: X/100
          
          Do not use markdown code blocks. Output raw text only.`
        },
        { role: "user", content: userScript }
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.1,
    });

    const responseText = chatCompletion.choices[0]?.message?.content || "-- Scan failed.";
    return NextResponse.json({ report: responseText });
  } catch (error) {
    console.error("Auditor API Error:", error);
    return NextResponse.json({ report: "-- System Timeout. Please check your Groq API key or internet connection." }, { status: 500 });
  }
}