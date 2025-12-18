import * as z from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production']),
  EXA_API_KEY: z.string().min(1, 'EXA_API_KEY is required'),
  GEMINI_API_KEY: z.string().min(1, 'GEMINI_API_KEY is required'),
  DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),
  DATABASE_AUTH_TOKEN: z.string().optional(),
  RESEND_API_KEY: z.string().optional(),
  NOTIFICATIONS_EMAIL_TO: z.string().optional(),
  NOTIFICATIONS_EMAIL_FROM: z.string().optional(),
  GOOGLE_CLIENT_ID: z.string(),
  GOOGLE_CLIENT_SECRET: z.string(),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  const errors = Object.entries(parsedEnv.error.flatten().fieldErrors)
    .map(([key, values]) => `${key}: ${values?.join(', ')}`)
    .join('; ');
  throw new Error(`Invalid environment variables: ${errors}`);
}

export const config = {
  nodeEnv: parsedEnv.data.NODE_ENV,
  exaApiKey: parsedEnv.data.EXA_API_KEY,
  geminiApiKey: parsedEnv.data.GEMINI_API_KEY,
  databaseUrl: parsedEnv.data.DATABASE_URL,
  databaseAuthToken: parsedEnv.data.DATABASE_AUTH_TOKEN,
  resendApiKey: parsedEnv.data.RESEND_API_KEY,
  notificationsEmailTo: parsedEnv.data.NOTIFICATIONS_EMAIL_TO,
  notificationsEmailFrom: parsedEnv.data.NOTIFICATIONS_EMAIL_FROM,
  googleClientId: parsedEnv.data.GOOGLE_CLIENT_ID,
  googleClientSecret: parsedEnv.data.GOOGLE_CLIENT_SECRET,
};
