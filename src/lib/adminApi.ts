export const ADMIN_API_BASE =
  (import.meta.env.VITE_ADMIN_PANEL_URL || 'http://localhost:3101').replace(/\/$/, '')

export async function fetchAdminJson<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${ADMIN_API_BASE}${path}`)
    if (!res.ok) return null
    return (await res.json()) as T
  } catch (error) {
    console.error(`Failed to fetch ${path}`, error)
    return null
  }
}
