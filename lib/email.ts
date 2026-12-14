// ─────────────────────────────────────────────────────────────────────────────
// PVGC — Transactional email (Resend)
//
// This replaces the old Netlify Forms AJAX trick, which silently dropped every
// submission: the site deploys as a dynamic Next.js app via
// @netlify/plugin-nextjs, so Netlify's build-time static-HTML form crawler
// never saw the <form data-netlify="true"> tag and never created a form to
// collect against.
//
// Setup required before this actually sends mail (none of this can be done
// from here — it needs access to the Resend account and the pvgc.ca DNS):
//   1. Create a Resend account (resend.com) and verify the pvgc.ca domain
//      there (adds a few DNS TXT/CNAME records at your domain registrar).
//   2. Set RESEND_API_KEY in Netlify's environment variables (Site settings →
//      Environment variables) and in a local .env.local for dev.
//   3. Confirm projects@pvgc.ca and labs@pvgc.ca are real, monitored mailboxes
//      (e.g. via Google Workspace / Zoho Mail on the pvgc.ca domain) — if the
//      domain has no email hosting at all, mail sent "to" those addresses
//      will bounce even once sending itself works correctly.
// ─────────────────────────────────────────────────────────────────────────────

import { Resend } from 'resend'

const FROM_ADDRESS = 'PVGC <notifications@pvgc.ca>'

type SendArgs = {
  to: string | string[]
  subject: string
  replyTo?: string
  html: string
}

export async function sendNotificationEmail({ to, subject, replyTo, html }: SendArgs) {
  const apiKey = process.env.RESEND_API_KEY

  if (!apiKey) {
    // Fail loudly in server logs rather than silently "succeeding" like the
    // old Netlify Forms bug did — but don't crash the request, so the form
    // can still show a clear error to the person submitting it.
    console.error(
      '[email] RESEND_API_KEY is not set — email was NOT sent. ' +
      'Set it in Netlify env vars (and .env.local for dev) once the ' +
      'pvgc.ca domain is verified in Resend.'
    )
    return { ok: false as const, error: 'Email service is not configured yet.' }
  }

  const resend = new Resend(apiKey)

  const { error } = await resend.emails.send({
    from: FROM_ADDRESS,
    to,
    subject,
    html,
    ...(replyTo ? { replyTo } : {}),
  })

  if (error) {
    console.error('[email] Resend send failed:', error)
    return { ok: false as const, error: error.message ?? 'Failed to send email.' }
  }

  return { ok: true as const }
}

// Small helper so every notification email looks consistent.
export function renderNotificationEmail(opts: {
  heading: string
  rows: { label: string; value: string }[]
}) {
  const { heading, rows } = opts
  const rowsHtml = rows
    .filter((r) => r.value && r.value.trim().length > 0)
    .map(
      (r) => `
        <tr>
          <td style="padding:10px 16px;border-bottom:1px solid #e8e4dc;font:13px/1.4 -apple-system,sans-serif;color:#6b6358;white-space:nowrap;vertical-align:top;">${escapeHtml(r.label)}</td>
          <td style="padding:10px 16px;border-bottom:1px solid #e8e4dc;font:13px/1.5 -apple-system,sans-serif;color:#2a2622;">${escapeHtml(r.value).replace(/\n/g, '<br/>')}</td>
        </tr>`
    )
    .join('')

  return `
    <div style="font-family:-apple-system,sans-serif;max-width:560px;margin:0 auto;">
      <h2 style="font-size:18px;color:#2a2622;margin:0 0 16px;">${escapeHtml(heading)}</h2>
      <table style="width:100%;border-collapse:collapse;border:1px solid #e8e4dc;border-radius:8px;overflow:hidden;">
        ${rowsHtml}
      </table>
      <p style="font:12px/1.5 -apple-system,sans-serif;color:#9a9285;margin-top:20px;">
        Sent automatically from the pvgc.ca website.
      </p>
    </div>
  `
}

function escapeHtml(str: string) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}
