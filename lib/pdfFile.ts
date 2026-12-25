import { PDFArray, PDFDict, PDFDocument, PDFName, type PDFPage } from "pdf-lib";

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

// Parent is needed to read inherited values; pdf-lib drops it when it copies the page.
const PAGE_KEYS = ["Type", "Parent", "MediaBox", "CropBox", "BleedBox", "TrimBox", "ArtBox", "Rotate", "UserUnit", "Group", "Resources", "Contents", "Annots"];
const isName = (v: unknown, name: string) => v === PDFName.of(name);

// copyPages follows every reference. A table of contents link or a form field would pull whole
// unselected pages into the new file, hidden but readable. Cut those references first.
function detach(page: PDFPage) {
  const node = page.node;
  for (const key of node.keys()) if (!PAGE_KEYS.includes(key.decodeText())) node.delete(key);
  const annots = node.lookup(PDFName.of("Annots"));
  if (!(annots instanceof PDFArray)) return;
  const kept = [];
  for (let i = 0; i < annots.size(); i++) {
    const annot = annots.lookup(i);
    if (!(annot instanceof PDFDict)) continue;
    const action = annot.lookup(PDFName.of("A"));
    const uri = action instanceof PDFDict && isName(action.lookup(PDFName.of("S")), "URI") ? action.get(PDFName.of("URI")) : undefined;
    if (isName(annot.lookup(PDFName.of("Subtype")), "Link") && !uri) continue;
    for (const key of ["P", "Parent", "A", "AA", "PA", "Dest", "Popup", "IRT"]) annot.delete(PDFName.of(key));
    if (uri) annot.set(PDFName.of("A"), node.context.obj({ S: "URI", URI: uri }));
    kept.push(annots.get(i));
  }
  node.set(PDFName.of("Annots"), node.context.obj(kept));
}

export async function appendPages(target: PDFDocument, source: PDFDocument, indices: number[]) {
  indices.forEach(i => detach(source.getPage(i)));
  (await target.copyPages(source, indices)).forEach(p => target.addPage(p));
}

export function saveBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
