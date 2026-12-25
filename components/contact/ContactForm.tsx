"use client"

import { useState } from "react"

export default function ContactForm() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [subject, setSubject] = useState("general")
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  const inputStyle = {
    width: "100%",
    padding: "10px 14px",
    fontSize: 16,
    letterSpacing: "-0.02em",
    color: "#181c1e",
    background: "#f7fafc",
    border: "1.5px solid #8492a6",
    borderRadius: 4,
    boxSizing: "border-box" as const,
  }

  const labelStyle = {
    display: "block",
    fontSize: 14,
    fontWeight: 600,
    color: "#181c1e",
    marginBottom: 8,
  }

  const handleSubmit = () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in all fields.")
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.")
      return
    }
    setError("")
    const body = encodeURIComponent(`Name: ${name}\n\nSubject: ${subject}\n\nMessage:\n${message}`)
    const mailto = `mailto:info@klickifyagency.com?subject=${encodeURIComponent(`[${subject}] ${name}`)}&body=${body}`
    window.location.href = mailto
  }

  return (
    <>
      <div style={{ background: "#ffffff", borderRadius: 8, padding: "28px 24px", boxShadow: "0px 8px 24px rgba(24,28,30,0.06)" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div>
            <label htmlFor="contact-name" style={labelStyle}>Name</label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Your name"
              style={inputStyle}
            />
          </div>
          <div>
            <label htmlFor="contact-email" style={labelStyle}>Email</label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              style={inputStyle}
            />
          </div>
          <div>
            <label htmlFor="contact-subject" style={labelStyle}>Subject</label>
            <select
              id="contact-subject"
              value={subject}
              onChange={e => setSubject(e.target.value)}
              style={{ ...inputStyle }}
            >
              <option value="general">General inquiry</option>
              <option value="bug">Bug report</option>
              <option value="feedback">Feedback or idea</option>
              <option value="correction">Correction to a guide</option>
              <option value="business">Business inquiry</option>
            </select>
          </div>
          <div>
            <label htmlFor="contact-message" style={labelStyle}>Message</label>
            <textarea
              id="contact-message"
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="Describe your issue or question in detail."
              rows={5}
              style={{ ...inputStyle, resize: "vertical" }}
            />
          </div>

          {error && (
            <p role="alert" style={{ fontSize: 14, color: "#b91c1c", letterSpacing: "-0.02em", margin: 0 }}>
              {error}
            </p>
          )}

          <button
            onClick={handleSubmit}
            style={{
              background: "linear-gradient(135deg, #0058c3, #0070f3)",
              color: "#ffffff",
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              border: "none",
              borderRadius: 4,
              padding: "12px 24px",
              cursor: "pointer",
              width: "100%",
            }}
          >
            Open in my email app
          </button>
        </div>
      </div>

      <p style={{ fontSize: 13, color: "#5a6778", letterSpacing: "-0.02em", marginTop: 20, textAlign: "center" }}>
        The button opens your email program with the message ready to send. Nothing happens? Write to{" "}
        <a href="mailto:info@klickifyagency.com" style={{ color: "#0058c3", textDecoration: "none" }}>
          info@klickifyagency.com
        </a>
      </p>
    </>
  )
}
