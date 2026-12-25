// Measured on 2026-12-25 with the compressor on this site. Sizes in bytes; null = the tool found nothing worth removing.
export interface TestFile { name: string; url: string; pages: number; kind: string; original: number; low: number | null; medium: number | null; high: number | null }

export const testFiles: TestFile[] = [
  { name: "NASA, Artemis Plan", url: "https://www.nasa.gov/wp-content/uploads/2020/12/artemis_plan-20200921.pdf", pages: 74, kind: "Report with many photos", original: 36927385, low: 16074173, medium: 10545291, high: 7615785 },
  { name: "USDA and HHS, Dietary Guidelines 2020-2025", url: "https://www.dietaryguidelines.gov/sites/default/files/2020-12/Dietary_Guidelines_for_Americans_2020-2025.pdf", pages: 164, kind: "Print design, CMYK images", original: 32157287, low: 31580251, medium: 31379159, high: 31241209 },
  { name: "USGS, gemstones booklet", url: "https://pubs.usgs.gov/gip/70039210/report.pdf", pages: 36, kind: "Color scan", original: 15216716, low: 7081346, medium: 3406317, high: 1865642 },
  { name: "NASA, 1971 technical report", url: "https://ntrs.nasa.gov/api/citations/19710015566/downloads/19710015566.pdf", pages: 230, kind: "Black-and-white scan", original: 12485794, low: 12352340, medium: 12352266, high: 12352258 },
  { name: "NACA, 1958 technical report", url: "https://ntrs.nasa.gov/api/citations/19930091059/downloads/19930091059.pdf", pages: 70, kind: "Black-and-white scan", original: 6771826, low: 6731206, medium: 6731142, high: 6731133 },
  { name: "FAA, Remote Pilot study guide", url: "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/remote_pilot_study_guide.pdf", pages: 88, kind: "Text with figures", original: 6730865, low: 4385548, medium: 3348988, high: 2477608 },
  { name: "IRS, Form 1040 instructions", url: "https://www.irs.gov/pub/irs-pdf/i1040gi.pdf", pages: 126, kind: "Text and tables", original: 4434643, low: null, medium: null, high: null },
  { name: "FEMA, Are You Ready? guide", url: "https://www.ready.gov/sites/default/files/2021-11/are-you-ready-guide.pdf", pages: 36, kind: "Brochure with photos", original: 4233522, low: 2340157, medium: 1808780, high: 1272055 },
  { name: "NASA, Systems Engineering Handbook", url: "https://www.nasa.gov/wp-content/uploads/2018/09/nasa_systems_engineering_handbook_0.pdf", pages: 297, kind: "Text with diagrams", original: 3773440, low: null, medium: 3691777, high: 3416224 },
  { name: "USCIS, Welcome to the United States (M-618)", url: "https://www.uscis.gov/sites/default/files/document/guides/M-618.pdf", pages: 116, kind: "Illustrated guide", original: 3746667, low: 3149470, medium: 3146853, high: 3095691 },
  { name: "IRS, Publication 17", url: "https://www.irs.gov/pub/irs-pdf/p17.pdf", pages: 142, kind: "Text and tables", original: 3088632, low: null, medium: null, high: null },
  { name: "IRS, Publication 15", url: "https://www.irs.gov/pub/irs-pdf/p15.pdf", pages: 60, kind: "Text and tables", original: 1897299, low: 1732818, medium: 1377042, high: 1183719 },
  { name: "Census Bureau, Income in the United States (P60-282)", url: "https://www2.census.gov/library/publications/2024/demo/p60-282.pdf", pages: 59, kind: "Text with charts", original: 1890167, low: 1739527, medium: 1687347, high: 1659044 },
  { name: "NIST, Cybersecurity Framework 2.0", url: "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf", pages: 32, kind: "Text with figures", original: 1518858, low: 1156872, medium: 981914, high: 834664 },
  { name: "NIST, SP 800-63B", url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-63b.pdf", pages: 80, kind: "Text", original: 1480377, low: 1300004, medium: 1252344, high: 1224267 },
  { name: "USCIS, Form I-9", url: "https://www.uscis.gov/sites/default/files/document/forms/i-9.pdf", pages: 4, kind: "Fillable form", original: 524095, low: null, medium: null, high: null },
  { name: "IRS, Form 1040", url: "https://www.irs.gov/pub/irs-pdf/f1040.pdf", pages: 2, kind: "Fillable form", original: 279773, low: null, medium: null, high: null },
  { name: "IRS, Form W-9", url: "https://www.irs.gov/pub/irs-pdf/fw9.pdf", pages: 6, kind: "Fillable form", original: 140815, low: 134533, medium: 134376, high: 134358 },
]

export const mb = (bytes: number) => (bytes / 1e6).toFixed(bytes < 1e6 ? 2 : 1) + " MB"
export const saved = (f: TestFile, level: "low" | "medium" | "high") => 100 - (100 * (f[level] ?? f.original)) / f.original
export const cell = (f: TestFile, level: "low" | "medium" | "high") => f[level] === null ? "No change" : `${mb(f[level]!)} (−${Math.round(saved(f, level))}%)`
export const median = (level: "low" | "medium" | "high") => {
  const v = testFiles.map(f => saved(f, level)).sort((a, b) => a - b), m = v.length / 2
  return Math.round(v.length % 2 ? v[Math.floor(m)] : (v[m - 1] + v[m]) / 2)
}
