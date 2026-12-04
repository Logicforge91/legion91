const MAX_BODY_LENGTH = 12_000;
const DEFAULT_RECIPIENT = 'sumanks1307@gmail.com';
const MAIL_TIMEOUT_MS = 10_000;

const json = (statusCode, payload) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(payload),
});

const clean = (value, limit) => String(value ?? '').trim().slice(0, limit);

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function handler(event) {
  if (event.httpMethod !== 'POST') return json(405, { error: 'Method not allowed' });

  const rawBody = String(event.body ?? '');
  if (rawBody.length > MAX_BODY_LENGTH) return json(413, { error: 'Request is too large' });

  let payload;
  try {
    payload = JSON.parse(rawBody || '{}');
  } catch {
    return json(400, { error: 'Invalid request' });
  }

  if (payload['bot-field']) return json(200, { ok: true });

  const name = clean(payload.name, 100);
  const rawEmail = String(payload.email ?? '').trim();
  const email = rawEmail.slice(0, 254);
  const company = clean(payload.company, 150);
  const message = clean(payload.message, 3000);

  if (!name || !isEmail(rawEmail) || message.length < 20) {
    return json(422, { error: 'Please provide a valid name, email, and message.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) {
    console.error('Contact form mail credentials are not configured.');
    return json(503, { error: 'Mail service is unavailable' });
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), MAIL_TIMEOUT_MS);

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [process.env.CONTACT_TO_EMAIL || DEFAULT_RECIPIENT],
        reply_to: email,
        subject: `Portfolio enquiry from ${name}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Company: ${company || 'Not provided'}`,
          '',
          'Message:',
          message,
        ].join('\n'),
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      console.error(`Contact form mail provider returned ${response.status}.`);
      return json(502, { error: 'Message could not be sent' });
    }

    return json(200, { ok: true });
  } catch (error) {
    if (error?.name === 'AbortError') return json(504, { error: 'Mail service timed out' });
    console.error('Contact form mail request failed.', error);
    return json(502, { error: 'Message could not be sent' });
  } finally {
    clearTimeout(timeoutId);
  }
}
