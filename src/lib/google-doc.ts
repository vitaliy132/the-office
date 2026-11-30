import { google } from "googleapis";
import { isValidEmail } from "./email";
import { isTicketNightId, ticketNights } from "./ticket-nights";

export type TicketEntry = {
  night: string;
  firstName: string;
  lastName: string;
  email: string;
  telephone: string;
};

const fieldLabels = ["Submitted", "First name", "Last name", "Email", "Telephone"] as const;

export function parseTicketEntry(formData: FormData): TicketEntry | null {
  const firstName = field(formData.get("first-name"), 80);
  const lastName = field(formData.get("last-name"), 80);
  const email = field(formData.get("email"), 200);
  const telephone = field(formData.get("telephone"), 40);
  const nightRaw = field(formData.get("night"), 40) ?? "";

  if (!firstName || !lastName || !email || !telephone) return null;
  if (!isValidEmail(email)) return null;
  if (telephone.replace(/\D/g, "").length < 7) return null;

  const night =
    nightRaw === ""
      ? "Ticket request"
      : isTicketNightId(nightRaw)
        ? ticketNights[nightRaw]
        : null;

  if (!night) return null;

  return { night, firstName, lastName, email, telephone };
}

export function buildTicketBlock(entry: TicketEntry, submittedAt: Date) {
  const heading = `${entry.night}\n`;
  const values = [
    formatLondon(submittedAt),
    entry.firstName,
    entry.lastName,
    entry.email,
    entry.telephone,
  ];
  const width = Math.max(...fieldLabels.map((label) => label.length));
  let body = "\n";
  const bold = fieldLabels.map((label, index) => {
    const start = heading.length + body.length;
    body += `${label.padEnd(width)}  ${values[index]}\n`;
    return { start, end: start + label.length };
  });

  return {
    text: `${heading}${body}\n`,
    headingLength: heading.length,
    bold,
  };
}

export async function appendTicketEntry(entry: TicketEntry, submittedAt = new Date()) {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const key = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  const documentId = process.env.GOOGLE_DOC_ID;

  if (!email || !key || !documentId) {
    throw new Error("Google Docs is not configured");
  }

  const auth = new google.auth.GoogleAuth({
    credentials: { client_email: email, private_key: key },
    scopes: ["https://www.googleapis.com/auth/documents"],
  });
  const docs = google.docs({ version: "v1", auth });
  const document = await docs.documents.get({ documentId });
  const content = document.data.body?.content ?? [];
  const end = content.at(-1)?.endIndex;
  const index = typeof end === "number" && end > 1 ? end - 1 : 1;
  const block = buildTicketBlock(entry, submittedAt);

  await docs.documents.batchUpdate({
    documentId,
    requestBody: {
      requests: [
        {
          insertText: {
            location: { index },
            text: block.text,
          },
        },
        {
          updateParagraphStyle: {
            range: { startIndex: index, endIndex: index + block.headingLength },
            paragraphStyle: { namedStyleType: "HEADING_2" },
            fields: "namedStyleType",
          },
        },
        ...block.bold.map((range) => ({
          updateTextStyle: {
            range: {
              startIndex: index + range.start,
              endIndex: index + range.end,
            },
            textStyle: { bold: true },
            fields: "bold",
          },
        })),
      ],
    },
  });
}

function field(value: FormDataEntryValue | null, max: number) {
  if (typeof value !== "string") return null;
  const cleaned = value.replace(/[\r\n\t]+/g, " ").replace(/\s+/g, " ").trim();
  if (!cleaned || cleaned.length > max) return null;
  return cleaned;
}

export function formatLondon(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(date);
}
