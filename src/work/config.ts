// Офлайн-сборка всегда локальна, даже на машине с переменными пилота.
declare const __QADAM_LIVE__: boolean
export const live = __QADAM_LIVE__
export const endpoint = live ? (import.meta.env.VITE_SUPABASE_URL as string) : ''
export const storageName = 'qadam.work.live.v1.' + endpoint
