import * as z from 'zod';

const envSchema = z.object({
  EXA_API_KEY: z.string().min(1, 'EXA_API_KEY is required'),
  GEMINI_API_KEY: z.string().min(1, 'GEMINI_API_KEY is required'),
  TURSO_DATABASE_URL: z.string().min(1, 'TURSO_DATABASE_URL is required'),
  TURSO_AUTH_TOKEN: z.string().optional(),
  RESEND_API_KEY: z.string().optional(),
  NOTIFICATIONS_EMAIL_TO: z.string().email().optional(),
  NOTIFICATIONS_EMAIL_FROM: z.string().optional(),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  const errors = Object.entries(parsedEnv.error.flatten().fieldErrors)
    .map(([key, values]) => `${key}: ${values?.join(', ')}`)
    .join('; ');
  throw new Error(`Invalid environment variables: ${errors}`);
}

export const config = {
  exaApiKey: parsedEnv.data.EXA_API_KEY,
  geminiApiKey: parsedEnv.data.GEMINI_API_KEY,
  tursoDatabaseUrl: parsedEnv.data.TURSO_DATABASE_URL,
  tursoAuthToken: parsedEnv.data.TURSO_AUTH_TOKEN,
  resendApiKey: parsedEnv.data.RESEND_API_KEY,
  notificationsEmailTo: parsedEnv.data.NOTIFICATIONS_EMAIL_TO,
  notificationsEmailFrom: parsedEnv.data.NOTIFICATIONS_EMAIL_FROM,
};
