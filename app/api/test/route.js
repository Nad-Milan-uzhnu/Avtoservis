import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({
    message: 'API працює! Avtoservis',
    timestamp: new Date().toISOString()
  })
}