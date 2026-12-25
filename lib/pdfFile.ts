import { PDFDocument } from "pdf-lib";

// Some phones and Windows setups send a PDF with an empty MIME type.
export function isPdf(file: File): boolean {
  return file.type === "application/pdf" || /\.pdf$/i.test(file.name);
}

// pdf-lib cannot decrypt. Loading with ignoreEncryption produced blank or broken pages that looked like a success.
export async function openPdf(bytes: ArrayBuffer, name: string): Promise<PDFDocument> {
  try {
    const doc = await PDFDocument.load(bytes);
    doc.getPageCount(); // a damaged file can load and only fail here
    return doc;
  } catch (e) {
    // instanceof EncryptedPDFError is always false: pdf-lib ships ES5 classes.
    throw new Error(e instanceof Error && e.message.includes("is encrypted")
      ? `"${name}" is password protected. Remove the password first, then try again.`
      : `"${name}" could not be read. It may be damaged or not a real PDF.`);
  }
}

export function saveBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
