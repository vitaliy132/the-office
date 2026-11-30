import { google } from "googleapis";
import { formatLondon, type TicketEntry } from "./google-doc";
import { ticketNights } from "./ticket-nights";

const headers = ["Submitted", "Time", "Night", "First name", "Last name", "Email", "Telephone"] as const;
const nightColumn = headers.indexOf("Night");
const telephoneColumn = headers.indexOf("Telephone");

function formatLondonTime(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(date);
}

export function ticketSheetRow(entry: TicketEntry, submittedAt: Date) {
  return [
    formatLondon(submittedAt),
    formatLondonTime(submittedAt),
    entry.night,
    entry.firstName,
    entry.lastName,
    entry.email,
    entry.telephone,
  ];
}

export function telephoneKey(value: string) {
  let digits = value.replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.startsWith("44") && digits.length >= 12) digits = `0${digits.slice(2)}`;
  return digits;
}

export function countHousePartyRows(rows: string[][]) {
  const night = ticketNights["house-party-3"];
  return rows.filter((row) => row[nightColumn] === night).length;
}

export function telephoneAlreadyUsed(rows: string[][], telephone: string) {
  const key = telephoneKey(telephone);
  return rows.some((row) => telephoneKey(row[telephoneColumn] ?? "") === key);
}

export async function readTicketSheet() {
  const sheet = await openSheet();
  const current = await sheet.sheets.spreadsheets.values.get({
    spreadsheetId: sheet.spreadsheetId,
    range: sheetRange(sheet.title, `A:${lastColumn()}`),
  });
  const rows = (current.data.values ?? []).map((row) => row.map((cell) => String(cell ?? "")));

  return { ...sheet, rows };
}

export async function countHousePartyTickets() {
  const { rows } = await readTicketSheet();
  return countHousePartyRows(rows);
}

export async function appendTicketRow(
  entry: TicketEntry,
  submittedAt: Date,
  sheet: Awaited<ReturnType<typeof readTicketSheet>>,
) {
  const { sheets, spreadsheetId, sheetId, title, rows } = sheet;
  const header = rows[0] ?? [];
  const headerReady = headers.every((label, index) => header[index] === label);

  if (!headerReady) {
    if (header.some((cell) => String(cell ?? "").trim())) {
      throw new Error("Google Sheet header is not the ticket columns");
    }

    const range = sheetRange(title, "A1:F1");
    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range,
      valueInputOption: "RAW",
      requestBody: { values: [Array.from(headers)] },
    });
    await sheets.spreadsheets.batchUpdate({
      spreadsheetId,
      requestBody: {
        requests: [
          {
            repeatCell: {
              range: {
                sheetId,
                startRowIndex: 0,
                endRowIndex: 1,
                startColumnIndex: 0,
                endColumnIndex: headers.length,
              },
              cell: { userEnteredFormat: { textFormat: { bold: true } } },
              fields: "userEnteredFormat.textFormat.bold",
            },
          },
        ],
      },
    });
  }

  const appended = await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: sheetRange(title, `A:${lastColumn()}`),
    valueInputOption: "RAW",
    insertDataOption: "INSERT_ROWS",
    requestBody: { values: [ticketSheetRow(entry, submittedAt)] },
  });
  const rowNumber = Number(appended.data.updates?.updatedRange?.match(/![A-Z]+(\d+)/)?.[1]);

  if (rowNumber > 1) {
    await sheets.spreadsheets.batchUpdate({
      spreadsheetId,
      requestBody: {
        requests: [
          {
            repeatCell: {
              range: {
                sheetId,
                startRowIndex: rowNumber - 1,
                endRowIndex: rowNumber,
                startColumnIndex: 0,
                endColumnIndex: headers.length,
              },
              cell: { userEnteredFormat: { textFormat: { bold: false } } },
              fields: "userEnteredFormat.textFormat.bold",
            },
          },
        ],
      },
    });
  }
}

function lastColumn() {
  return String.fromCharCode(64 + headers.length);
}

function sheetRange(title: string, cells: string) {
  return `'${title.replace(/'/g, "''")}'!${cells}`;
}

async function openSheet() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const key = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  const spreadsheetId = process.env.GOOGLE_SHEET_ID;

  if (!email || !key || !spreadsheetId) {
    throw new Error("Google Sheets is not configured");
  }

  const auth = new google.auth.GoogleAuth({
    credentials: { client_email: email, private_key: key },
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
  const sheets = google.sheets({ version: "v4", auth });
  const spreadsheet = await sheets.spreadsheets.get({ spreadsheetId });
  const sheet = spreadsheet.data.sheets?.[0];
  const sheetId = sheet?.properties?.sheetId;
  const title = sheet?.properties?.title ?? "Sheet1";

  if (sheetId === undefined || sheetId === null) {
    throw new Error("Google Sheet has no tab");
  }

  return { sheets, spreadsheetId, sheetId, title };
}
