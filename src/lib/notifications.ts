import { config } from '@/config';

type RequestCreditsEmail = {
  userId: string;
  userEmail?: string | null;
  totalQueries: number;
};

function getNotificationRecipient() {
  const adminFallback = (process.env.ADMIN_EMAILS ?? '')
    .split(',')
    .map((email) => email.trim())
    .filter(Boolean)[0];

  return config.notificationsEmailTo ?? adminFallback;
}

export async function sendRequestMoreCreditsEmail(
  payload: RequestCreditsEmail
) {
  const apiKey = config.resendApiKey;
  const to = getNotificationRecipient();
  const from = config.notificationsEmailFrom || 'onboarding@resend.dev';

  if (!apiKey) {
    throw new Error('RESEND_API_KEY is not configured.');
  }

  if (!to) {
    throw new Error(
      'No notification recipient configured. Set NOTIFICATIONS_EMAIL_TO or ADMIN_EMAILS.'
    );
  }

  const html = [
    `<p>${payload.userEmail ?? 'Unknown user'} requested more search credits.</p>`,
    `<ul>`,
    `<li><strong>User ID:</strong> ${payload.userId}</li>`,
    `<li><strong>Email:</strong> ${payload.userEmail ?? 'n/a'}</li>`,
    `<li><strong>Total recorded searches:</strong> ${payload.totalQueries}</li>`,
    `<li><strong>Requested at:</strong> ${new Date().toISOString()}</li>`,
    `</ul>`,
  ].join('');

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to,
      subject: 'More search credits requested',
      html,
    }),
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(
      `Failed to send notification email: ${response.status} ${body}`
    );
  }
}
