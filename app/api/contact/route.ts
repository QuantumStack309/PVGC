import { NextRequest, NextResponse } from 'next/server'
import { sendNotificationEmail, renderNotificationEmail } from '@/lib/email'
import { CONTACT_INFO } from '@/lib/constants'
import { isValidEmail } from '@/lib/validation'

export async function POST(req: NextRequest) {
  let body: Record<string, string>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request body.' }, { status: 400 })
  }

  const { mode, company, location, email, phone, testTypes, sampleVolume, timeline, labName, country } = body

  if (!email || (mode === 'project' && (!company || !location || !testTypes))) {
    return NextResponse.json({ ok: false, error: 'Missing required fields.' }, { status: 400 })
  }
  if (mode === 'lab' && !labName) {
    return NextResponse.json({ ok: false, error: 'Missing required fields.' }, { status: 400 })
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ ok: false, error: 'Enter a valid email address.' }, { status: 400 })
  }

  const isLab = mode === 'lab'
  const to = isLab ? CONTACT_INFO.labsEmail : CONTACT_INFO.projectsEmail

  const html = renderNotificationEmail({
    heading: isLab
      ? 'New laboratory inquiry — Contact page'
      : 'New project inquiry — Contact page',
    rows: isLab
      ? [
          { label: 'Laboratory', value: labName },
          { label: 'Country', value: country ?? '' },
          { label: 'Email', value: email },
          { label: 'Phone', value: phone ?? '' },
        ]
      : [
          { label: 'Company', value: company },
          { label: 'Project Location', value: location },
          { label: 'Email', value: email },
          { label: 'Phone', value: phone ?? '' },
          { label: 'Test Types Needed', value: testTypes },
          { label: 'Sample Volume Estimate', value: sampleVolume ?? '' },
          { label: 'Timeline', value: timeline ?? '' },
        ],
  })

  const result = await sendNotificationEmail({
    to,
    subject: isLab ? `New laboratory inquiry: ${labName}` : `New project inquiry: ${company}`,
    replyTo: email,
    html,
  })

  if (!result.ok) {
    return NextResponse.json({ ok: false, error: result.error }, { status: 502 })
  }
  return NextResponse.json({ ok: true })
}
