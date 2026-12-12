import { getPayload } from 'payload'
import config from '@payload-config'
import { pushDevSchema } from '@payloadcms/drizzle'
import { NextResponse } from 'next/server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const payload = await getPayload({ config })
    await pushDevSchema(payload.db as unknown as Parameters<typeof pushDevSchema>[0])
    return NextResponse.json({ ok: true, message: 'Schema sincronizado com sucesso' })
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err)
    return NextResponse.json({ ok: false, error: msg }, { status: 500 })
  }
}
