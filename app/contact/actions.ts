"use server"

import { headers } from "next/headers"
import { Resend } from "resend"
import {
  contactSchema,
  type ContactInput,
  type ContactResult,
} from "@/lib/contact-schema"
import { site } from "@/content/site"

// shortcut: in-memory limit is per server instance and resets on cold start; move to Upstash/Redis or Vercel KV if spam gets through.
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const hits = new Map<string, number[]>()

function rateLimited(key: string) {
  const now = Date.now()
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(key, recent)
  if (hits.size > 5000) hits.clear() // keeps memory bounded under abuse
  return recent.length > MAX_PER_WINDOW
}

const escapeHtml = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!,
  )

export async function submitContact(
  input: ContactInput,
): Promise<ContactResult> {
  // Bots that fill the hidden field get a normal-looking success and nothing is sent.
  if (typeof input?.website === "string" && input.website.length > 0)
    return { ok: true }

  const parsed = contactSchema.safeParse(input)
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {}
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0])
      fieldErrors[key] ??= issue.message
    }
    return {
      ok: false,
      error: "Please check the highlighted fields.",
      fieldErrors,
    }
  }

  const h = await headers()
  const ip =
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    h.get("x-real-ip") ||
    "unknown"
  if (rateLimited(ip)) {
    return {
      ok: false,
      error: `Too many messages from this connection. Please try again in a few minutes or message us on WhatsApp at ${site.phoneDisplay}.`,
    }
  }

  const data = parsed.data
  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL
  const from =
    process.env.CONTACT_FROM_EMAIL ?? "Atlas Website <onboarding@resend.dev>"

  if (!apiKey || !to) {
    // In development the form works without email set up; in production a missing key must not drop leads silently.
    if (process.env.NODE_ENV !== "production") {
      console.info(
        "[contact] RESEND_API_KEY or CONTACT_TO_EMAIL not set. Submission:",
        data,
      )
      return { ok: true }
    }
    console.error(
      "[contact] RESEND_API_KEY or CONTACT_TO_EMAIL is missing in production.",
    )
    return {
      ok: false,
      error: `The form is temporarily unavailable. Please call or message us on WhatsApp at ${site.phoneDisplay}.`,
    }
  }

  const rows: [string, string][] = [
    ["Name", data.name],
    ["Email", data.email],
    ["Phone", data.phone || "Not given"],
    ["Company", data.company || "Not given"],
    ["Service", data.service],
    ["Budget", data.budget],
  ]

  try {
    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: data.email,
      subject: `New enquiry: ${data.service} from ${data.name}`,
      text: `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMessage:\n${data.message}`,
      html: `<table>${rows
        .map(
          ([k, v]) =>
            `<tr><td><strong>${k}</strong></td><td>${escapeHtml(v)}</td></tr>`,
        )
        .join(
          "",
        )}</table><p><strong>Message</strong></p><p style="white-space:pre-wrap">${escapeHtml(data.message)}</p>`,
    })
    if (error) throw new Error(error.message)
    return { ok: true }
  } catch (err) {
    console.error("[contact] Resend failed:", err)
    return {
      ok: false,
      error: `We could not send your message just now. Please try again, or message us on WhatsApp at ${site.phoneDisplay}.`,
    }
  }
}
