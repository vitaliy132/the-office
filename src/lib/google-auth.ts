import { google } from "googleapis";

export function googleAuth(scope: string) {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const key = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (!email || !key) return null;

  return new google.auth.GoogleAuth({
    credentials: { client_email: email, private_key: key },
    scopes: [scope],
  });
}
