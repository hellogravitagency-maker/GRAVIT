import Papa from 'papaparse';
import { readSheet } from 'read-excel-file/browser';

export interface ParsedStudentImportRow {
  full_name: string;
  roll_number: string;
  email: string;
  phone?: string;
  institution?: string;
  start_date?: string;
  end_date?: string;
}

function normalizeHeader(value: unknown): string {
  return String(value ?? '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_');
}

function findColumnIndex(headers: string[], aliases: string[]): number {
  for (const alias of aliases) {
    const idx = headers.indexOf(alias);
    if (idx !== -1) return idx;
  }
  return headers.findIndex((h) => aliases.some((a) => h.includes(a)));
}

function cellToString(value: unknown): string {
  if (value === null || value === undefined) return '';
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    });
  }
  return String(value).trim();
}

function mapTableRows(rawRows: unknown[][]): ParsedStudentImportRow[] {
  if (rawRows.length < 2) {
    throw new Error('File must include a header row and at least one student record.');
  }

  const headers = rawRows[0].map(normalizeHeader);
  const nameIdx = findColumnIndex(headers, ['full_name', 'student_name', 'name']);
  const rollIdx = findColumnIndex(headers, ['roll_number', 'roll_no', 'roll', 'reg_no']);
  const emailIdx = findColumnIndex(headers, ['email', 'email_address', 'mail']);
  const phoneIdx = findColumnIndex(headers, ['phone', 'whatsapp', 'mobile', 'phone_number']);
  const instIdx = findColumnIndex(headers, ['institution', 'college', 'university', 'college_name']);
  const startIdx = findColumnIndex(headers, ['start_date', 'from_date', 'from']);
  const endIdx = findColumnIndex(headers, ['end_date', 'completion_date', 'to_date', 'to']);

  if (nameIdx === -1 || rollIdx === -1 || emailIdx === -1) {
    throw new Error(
      'Missing required columns. Ensure headers include Name, Roll Number, and Email.'
    );
  }

  const parsed: ParsedStudentImportRow[] = [];
  for (let i = 1; i < rawRows.length; i++) {
    const row = rawRows[i];
    if (!Array.isArray(row)) continue;

    const full_name = cellToString(row[nameIdx]);
    const roll_number = cellToString(row[rollIdx]).toUpperCase();
    const email = cellToString(row[emailIdx]).toLowerCase();

    if (!full_name || !roll_number || !email) continue;

    parsed.push({
      full_name,
      roll_number,
      email,
      phone: phoneIdx !== -1 ? cellToString(row[phoneIdx]) || undefined : undefined,
      institution: instIdx !== -1 ? cellToString(row[instIdx]) || undefined : undefined,
      start_date: startIdx !== -1 ? cellToString(row[startIdx]) || undefined : undefined,
      end_date: endIdx !== -1 ? cellToString(row[endIdx]) || undefined : undefined,
    });
  }

  if (parsed.length === 0) {
    throw new Error('No valid student rows found with Name, Roll Number, and Email.');
  }

  return parsed;
}

export async function parseStudentsSpreadsheet(file: File): Promise<ParsedStudentImportRow[]> {
  const lower = file.name.toLowerCase();
  if (lower.endsWith('.csv')) {
    const text = await file.text();
    const res = Papa.parse<unknown[]>(text, { skipEmptyLines: true });
    if (res.errors.length > 0 && res.data.length === 0) {
      throw new Error(res.errors[0].message || 'Could not parse CSV file');
    }
    return mapTableRows(res.data);
  }

  if (lower.endsWith('.xlsx') || lower.endsWith('.xls')) {
    const rows = await readSheet(file);
    return mapTableRows(rows as unknown[][]);
  }

  throw new Error('Unsupported file format. Please upload a .csv or .xlsx file.');
}
