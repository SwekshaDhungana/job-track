type RequiredEnvKey = "NEXTAUTH_URL" | "NEXTAUTH_SECRET" | "DATABASE_URL";

const getRequiredEnv = (key: RequiredEnvKey): string => {
  const value = process.env[key];

  if (!value || value.trim().length === 0) {
    throw new Error(`Missing required environment variable: ${key}`);
  }

  return value;
};

export const env = {
  appName: process.env.NEXT_PUBLIC_APP_NAME ?? "AI Job Tracker",
  nextAuthUrl: getRequiredEnv("NEXTAUTH_URL"),
  nextAuthSecret: getRequiredEnv("NEXTAUTH_SECRET"),
  databaseUrl: getRequiredEnv("DATABASE_URL"),
  openAiApiKey: process.env.OPENAI_API_KEY,
};