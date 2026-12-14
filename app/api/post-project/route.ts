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

  const {
    companyName, siteName, country, projectType,
    testTypes, sampleCount, specialRequirements,
    shippingMethod, desiredTimeline,
    briefNotes,
    contactName, contactEmail, contactPhone,
  } = body

  if (!companyName || !country || !projectType || !contactEmail) {
    return NextResponse.json({ ok: false, error: 'Missing required fields.' }, { status: 400 })
  }
  if (!isValidEmail(contactEmail)) {
    return NextResponse.json({ ok: false, error: 'Enter a valid email address.' }, { status: 400 })
  }

  const html = renderNotificationEmail({
    heading: 'New project brief — Post a Project',
    rows: [
      { label: 'Company Name', value: companyName },
      { label: 'Mine / Site Name', value: siteName ?? '' },
      { label: 'Country', value: country },
      { label: 'Project Type', value: projectType },
      { label: 'Test Types Needed', value: testTypes ?? '' },
      { label: 'Sample Count', value: sampleCount ?? '' },
      { label: 'Special Requirements', value: specialRequirements ?? '' },
      { label: 'Shipping Method', value: shippingMethod ?? '' },
      { label: 'Desired Timeline', value: desiredTimeline ?? '' },
      { label: 'Brief Notes', value: briefNotes ?? '' },
      { label: 'Contact Name', value: contactName ?? '' },
      { label: 'Contact Email', value: contactEmail },
      { label: 'Contact Phone', value: contactPhone ?? '' },
    ],
  })

  const result = await sendNotificationEmail({
    to: CONTACT_INFO.projectsEmail,
    subject: `New project brief: ${companyName}`,
    replyTo: contactEmail,
    html,
  })

  if (!result.ok) {
    return NextResponse.json({ ok: false, error: result.error }, { status: 502 })
  }
  return NextResponse.json({ ok: true })
}
