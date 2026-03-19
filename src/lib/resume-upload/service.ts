import {
  FormatError,
  InvalidPDFException,
  PasswordException,
  PDFParse,
  UnknownErrorException,
} from "pdf-parse";

import { ApiError } from "@/lib/api/errors";

export const MAX_RESUME_UPLOAD_SIZE = 5 * 1024 * 1024;

const PDF_MIME_TYPES = new Set(["application/pdf", "application/x-pdf"]);

const normalizeExtractedText = (text: string) => {
  return text
    .replace(/\r/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
};

const getFriendlyPdfErrorMessage = (error: unknown) => {
  if (error instanceof PasswordException) {
    return "This PDF is password-protected and can't be parsed.";
  }

  if (error instanceof InvalidPDFException || error instanceof FormatError) {
    return "This PDF appears corrupted or uses an unsupported format.";
  }

  if (error instanceof UnknownErrorException) {
    const details =
      typeof (error as UnknownErrorException & { details?: unknown }).details === "string"
        ? ((error as UnknownErrorException & { details?: unknown }).details as string)
        : "";

    if (/password/i.test(`${error.message} ${details}`)) {
      return "This PDF is password-protected and can't be parsed.";
    }

    if (/invalidpdf|formaterror|malformed|corrupt|bad xref/i.test(`${error.message} ${details}`)) {
      return "This PDF appears corrupted or uses an unsupported format.";
    }
  }

  if (error instanceof Error && /password/i.test(error.message)) {
    return "This PDF is password-protected and can't be parsed.";
  }

  return null;
};

const extractWithPdfParse = async (data: Buffer) => {
  const parser = new PDFParse({ data });

  try {
    const result = await parser.getText();
    return normalizeExtractedText(result.text);
  } finally {
    await parser.destroy();
  }
};

export const validateResumePdfFile = (file: File) => {
  if (!file.size) {
    throw new ApiError(400, "EMPTY_FILE", "Resume file is empty.");
  }

  if (file.size > MAX_RESUME_UPLOAD_SIZE) {
    throw new ApiError(413, "FILE_TOO_LARGE", "Resume PDF must be 5MB or smaller.");
  }

  const hasPdfExtension = file.name.toLowerCase().endsWith(".pdf");
  const hasPdfMimeType = PDF_MIME_TYPES.has(file.type);

  if (!hasPdfExtension && !hasPdfMimeType) {
    throw new ApiError(400, "INVALID_FILE_TYPE", "Only PDF resume uploads are supported.");
  }
};

export const extractResumeTextFromPdfFile = async (file: File) => {
  validateResumePdfFile(file);

  const data = Buffer.from(await file.arrayBuffer());

  try {
    const extractedText = await extractWithPdfParse(data);

    if (extractedText) {
      return extractedText;
    }
  } catch (error) {
    const friendlyMessage = getFriendlyPdfErrorMessage(error);

    if (friendlyMessage) {
      throw new ApiError(422, "PDF_PARSE_FAILED", friendlyMessage);
    }

    console.error("Resume PDF extraction failed.", error);
    throw new ApiError(422, "PDF_PARSE_FAILED", "Unable to extract text from that PDF resume.");
  }

  throw new ApiError(
    422,
    "PDF_PARSE_FAILED",
    "No selectable text was found in that PDF resume. If it is scanned or image-only, paste the resume text manually.",
  );
};
