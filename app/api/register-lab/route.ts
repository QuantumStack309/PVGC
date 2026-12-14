import { NextRequest, NextResponse } from 'next/server'
import { sendNotificationEmail, renderNotificationEmail } from '@/lib/email'
import { NOTIFICATION_EMAIL } from '@/lib/constants'
import { isValidEmail } from '@/lib/validation'

export async function POST(req: NextRequest) {
  let body: Record<string, string>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request body.' }, { status: 400 })
  }

  const {
    labName, country, yearFounded, teamSize,
    accreditationStatus, astmCategories,
    testCapabilities, equipmentList,
    capacityEstimate,
    contactName, contactEmail, contactPhone,
  } = body

  if (!labName || !country || !contactEmail) {
    return NextResponse.json({ ok: false, error: 'Missing required fields.' }, { status: 400 })
  }
  if (!isValidEmail(contactEmail)) {
    return NextResponse.json({ ok: false, error: 'Enter a valid email address.' }, { status: 400 })
  }

  const html = renderNotificationEmail({
    heading: 'New laboratory application — Register a Lab',
    rows: [
      { label: 'Laboratory Name', value: labName },
      { label: 'Country', value: country },
      { label: 'Year Founded', value: yearFounded ?? '' },
      { label: 'Team Size', value: teamSize ?? '' },
      { label: 'Accreditation Status', value: accreditationStatus ?? '' },
      { label: 'ASTM Categories Covered', value: astmCategories ?? '' },
      { label: 'Test Capabilities', value: testCapabilities ?? '' },
      { label: 'Equipment List', value: equipmentList ?? '' },
      { label: 'Capacity Estimate', value: capacityEstimate ?? '' },
      { label: 'Contact Name', value: contactName ?? '' },
      { label: 'Contact Email', value: contactEmail },
      { label: 'Contact Phone', value: contactPhone ?? '' },
    ],
  })

  const result = await sendNotificationEmail({
    to: NOTIFICATION_EMAIL,
    subject: `New lab application: ${labName}`,
    replyTo: contactEmail,
    html,
  })

  if (!result.ok) {
    return NextResponse.json({ ok: false, error: result.error }, { status: 502 })
  }
  return NextResponse.json({ ok: true })
}
