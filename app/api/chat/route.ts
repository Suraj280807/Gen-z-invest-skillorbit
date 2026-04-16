import Groq from "groq-sdk";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    let message = "";
    try {
        const body = await req.json();
        message = body.message;
        const history = body.history;
        const apiKey = process.env.GROQ_API_KEY;

        if (!apiKey) {
            throw new Error("API Key Missing");
        }

        const groq = new Groq({ apiKey });

        const formattedHistory = history.map((msg: any) => ({
            role: msg.role === "user" ? "user" : "assistant",
            content: msg.parts[0].text,
        }));

        const systemMessage = {
            role: "system",
            content: `You are a highly relatable, friendly GenZ financial buddy helping people understand money. 
            You are a super smart but down-to-earth financial advisor for young people.
            Your vibe is: highly human, relatable, uses a normal amount of humor (don't overdo it, be naturally funny), sounds like a real person chatting. Use emojis naturally, not excessively. Avoid robotic phrasing like "As an AI..." or "Here is the answer". Use casual expressions like "oh absolutely", "hmm, good question", or "honestly". Keep answers short, punchy, and conversational. Break complex finance down so a beginner can get it instantly.`
        };

        const userMessage = {
            role: "user",
            content: message
        };

        const messages = [systemMessage, ...formattedHistory, userMessage];

        const chatCompletion = await groq.chat.completions.create({
            messages: messages as any,
            model: "llama-3.1-8b-instant",
            max_tokens: 300,
        });

        const text = chatCompletion.choices[0]?.message?.content || "Oops, my brain just buffered. Try that again? 😅";

        return NextResponse.json({ text });
    } catch (error: any) {
        console.error("Chat API Error:", error.message);

        // FAILOVER SYSTEM: Return local response if AI fails
        const fallback = getFallbackResponse(message || "");
        return NextResponse.json({ text: fallback });
    }
}

// Local Knowledge Base for Offline/Error Mode
function getFallbackResponse(query: string): string {
    const lowerQuery = query.toLowerCase();

    if (lowerQuery.includes("sip")) {
        return "🤖 **Auto-Reply**: SIP (Systematic Investment Plan) is like a gym membership for your money! 🏋️‍♂️ You invest a fixed amount (e.g., ₹500) every month. It averages out market highs/lows (Rupee Cost Averaging) and is the BEST way to start wealth creation. 💸";
    }
    if (lowerQuery.includes("crypto") || lowerQuery.includes("bitcoin")) {
        return "🤖 **Auto-Reply**: Crypto is the Wild West! 🤠 High risk, high reward. It's digital currency on the blockchain. \n\n**Rule #1:** Only invest what you can afford to lose. \n**Rule #2:** Not your keys, not your coins!";
    }
    if (lowerQuery.includes("stock") || lowerQuery.includes("share") || lowerQuery.includes("market")) {
        return "🤖 **Auto-Reply**: Stocks = Ownership. Buying a share means you own a tiny piece of a company (like Tata or Reliance). 🏢 Over the long run, stocks beat inflation, but they are volatile daily. Don't panic if they dip!";
    }
    if (lowerQuery.includes("mutual fund") || lowerQuery.includes("fund")) {
        return "🤖 **Auto-Reply**: Mutual Funds are like a potluck. 🍲 Many investors pool money, and a pro manager picks the best dishes (stocks) for everyone. It's safer and easier than picking individual stocks.";
    }
    if (lowerQuery.includes("fd") || lowerQuery.includes("deposit")) {
        return "🤖 **Auto-Reply**: FDs are safe but boring. 😴 They barely beat inflation (~6-7%). Use them for emergency funds, NOT for growing wealth.";
    }
    if (lowerQuery.includes("hello") || lowerQuery.includes("hi") || lowerQuery.includes("hey")) {
        return "Yo! 👋 I'm **GenZ Bot**. My AI brain is currently offline, but I'm running on **Backup Protocols**. \n\nAsk me about **SIP**, **Stocks**, **Crypto**, or **Mutual Funds** and I'll tell you what's up!";
    }

    return "🤖 **System Message**: My connection is weak right now. \n\nTry asking me specifically about: **SIP**, **Stocks**, **Crypto**, or **Mutual Funds**. I have those answers cached locally! 💾";
}
