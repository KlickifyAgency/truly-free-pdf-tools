import type { Metadata } from "next"
import ToolPage from "@/components/tools/ToolPage"
import RemovePasswordTool from "@/components/tools/RemovePasswordTool"

export const metadata: Metadata = {
  title: "Remove PDF Password Free: Unlock Without Uploading",
  description: "Remove a password you know from a PDF, or lift printing and copying locks, in your browser. The file and the password never leave your device.",
  alternates: { canonical: "https://trulyfreetools.com/remove-pdf-password" },
}

export default function RemovePdfPasswordPage() {
  return (
    <ToolPage
      slug="remove-pdf-password"
      name={"Remove PDF Password"}
      h1={"Remove PDF Password"}
      intro={"Save a copy of a PDF without its password, or without the lock on printing and copying. If the PDF asks for a password to open, you need to know it. The file and the password stay on your device."}
      stepsTitle={"How to remove a PDF password"}
      steps={[
        [
          "Add the protected PDF",
          "The file is opened on your device."
        ],
        [
          "Type the password",
          "Use the one that opens the PDF. If the PDF opens normally and only blocks printing or copying, leave the field empty."
        ],
        [
          "Click Remove Password",
          "The pages do not change. Only the encryption is removed."
        ],
        [
          "Save the unlocked copy somewhere safe",
          "Anyone who gets this copy can open it. Keep the protected original if you still need it."
        ]
      ]}
      facts={{
        "title": "What it can and cannot open",
        "rows": [
          [
            "You know the opening password",
            "Works. It supports the usual PDF encryption types: RC4 and AES, 40 to 256 bits."
          ],
          [
            "The PDF opens but blocks printing or copying",
            "Works with the password field empty."
          ],
          [
            "You forgot the opening password",
            "Does not work. We do not guess or break passwords."
          ],
          [
            "PDFs protected by company rights systems",
            "Does not work with files tied to an account or a digital certificate."
          ]
        ]
      }}
      section={{
        "title": "Only unlock files you are allowed to unlock",
        "body": [
          "Use this on your own documents or when the owner has given you permission: a bank statement, a payslip, your own contract. Removing the protection of a document that belongs to someone else can break an agreement or the law.",
          "The work is done by qpdf, an open-source PDF program, compiled to run inside the browser. That is why there is no upload."
        ]
      }}
      faq={[
        [
          "What is the difference between the two kinds of password?",
          "The user password is needed to open the file. The owner password controls what you can do with it, such as printing or copying."
        ],
        [
          "Is my password sent to you?",
          "No. It is used inside your browser and cleared from the form when the file is unlocked."
        ],
        [
          "Why does it say that my PDF has no password?",
          "The file is not encrypted. If your PDF app still blocks something, the limit comes from the app and not from the file."
        ],
        [
          "Can this site add a password to a PDF?",
          "No. This tool only removes them."
        ]
      ]}
      related={[
        [
          "/blog/how-to-remove-pdf-password",
          "How PDF passwords work"
        ],
        [
          "/blog/how-to-share-pdf-files-securely",
          "How to share a PDF safely"
        ],
        [
          "/compress-pdf",
          "Compress PDF"
        ]
      ]}
    >
      <RemovePasswordTool />
    </ToolPage>
  )
}
