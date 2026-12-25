export const json = (data: unknown, status = 200, headers: Record<string, string> = {}) =>
  Response.json(data, { status, headers: { 'cache-control': 'no-store', ...headers } })

export const fail = (status: number, message: string) => json({ error: message }, status)

export async function readJson(request: Request, limit = 10_000): Promise<Record<string, unknown> | null> {
  const text = await request.text()
  if (text.length > limit) return null
  try {
    const value: unknown = JSON.parse(text)
    return value && typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, unknown>) : null
  } catch {
    return null
  }
}
