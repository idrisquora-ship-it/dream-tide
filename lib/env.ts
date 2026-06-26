import "server-only";

function getEnv(key: string, required = false): string | undefined {
  const value = process.env[key]?.trim();
  if (required && !value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value || undefined;
}

export const serverEnv = {
  elevenlabsApiKey: () => getEnv("ELEVENLABS_API_KEY"),
  elevenlabsVoiceId: () => getEnv("ELEVENLABS_VOICE_ID"),
  resendApiKey: () => getEnv("RESEND_API_KEY"),
  resendFromEmail: () =>
    getEnv("RESEND_FROM_EMAIL") ?? "Dreamtide <onboarding@resend.dev>",
  contactEmail: () => getEnv("CONTACT_EMAIL"),
  contactPhone: () => getEnv("CONTACT_PHONE"),
} as const;
