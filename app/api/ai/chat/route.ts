import { NextResponse } from "next/server";
import { classifyIntent } from "@/lib/ai/intents";
import { composeResponse } from "@/lib/ai/compose-response";

type ChatBody = {
  message?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ChatBody;
    const message = body.message?.trim();

    if (!message) {
      return NextResponse.json({ error: "Message is required." }, { status: 400 });
    }

    const intent = classifyIntent(message);
    const text = composeResponse(intent);

    return NextResponse.json({ text, intent });
  } catch {
    return NextResponse.json(
      { error: "Failed to process message." },
      { status: 500 },
    );
  }
}
