import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  return NextResponse.rewrite(new URL('/index.html', request.url))
}
