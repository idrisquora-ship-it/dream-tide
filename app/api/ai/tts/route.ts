import { NextResponse } from "next/server";
import { serverEnv } from "@/lib/env";

type TTSBody = {
  text?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as TTSBody;
    const text = body.text?.trim();

    if (!text) {
      return NextResponse.json({ error: "Text is required." }, { status: 400 });
    }

    const apiKey = serverEnv.elevenlabsApiKey();
    const voiceId = serverEnv.elevenlabsVoiceId();

    if (!apiKey || !voiceId) {
      return NextResponse.json(
        { error: "TTS is not configured." },
        { status: 503 },
      );
    }

    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}/stream`,
      {
        method: "POST",
        headers: {
          "xi-api-key": apiKey,
          "Content-Type": "application/json",
          Accept: "audio/mpeg",
        },
        body: JSON.stringify({
          text,
          model_id: "eleven_multilingual_v2",
          voice_settings: {
            stability: 0.5,
            similarity_boost: 0.75,
            style: 0.3,
          },
        }),
      },
    );

    if (!response.ok) {
      const err = await response.text();
      console.error("ElevenLabs error:", err);
      return NextResponse.json(
        { error: "TTS generation failed." },
        { status: 502 },
      );
    }

    const audioBuffer = await response.arrayBuffer();
    return new NextResponse(audioBuffer, {
      headers: {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "private, max-age=3600",
      },
    });
  } catch (error) {
    console.error("TTS error:", error);
    return NextResponse.json(
      { error: "TTS generation failed." },
      { status: 500 },
    );
  }
}
