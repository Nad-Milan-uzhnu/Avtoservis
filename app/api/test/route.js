import dbConnect from '@/lib/db'

export async function GET() {
  try {
    await dbConnect()

    return Response.json({
      message: 'MongoDB підключено!',
      status: 'ok',
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    return Response.json(
      {
        message: 'Помилка підключення до MongoDB',
        error: error instanceof Error ? error.message : 'Невідома помилка',
      },
      { status: 500 }
    )
  }
}