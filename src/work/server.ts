// Этот модуль загружается только в серверной сборке.
import { createClient } from '@supabase/supabase-js'
import { endpoint } from './config'
import { describe, type Attempt, type Draft, type Feedback } from '../domain/work'
const publicKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string

function client(staff: boolean) {
  const auth = {
    storageKey: 'qadam-' + (staff ? 'teacher' : 'student') + '-' + new URL(endpoint).hostname,
    persistSession: !staff,
    detectSessionInUrl: false,
    autoRefreshToken: !staff,
  }
  return createClient(endpoint, publicKey, {
    auth,
    global: {
      fetch: async (input, init) => {
        const controller = new AbortController()
        const timer = setTimeout(() => controller.abort(), 18000)
        try {
          return await fetch(input, { ...init, signal: controller.signal })
        } finally {
          clearTimeout(timer)
        }
      },
    },
  })
}
const student = client(false)
let teacher = client(true)
async function rpc<T>(staff: boolean, name: string, args: Record<string, unknown> = {}): Promise<T> {
  const { error, data } = await (staff ? teacher : student).rpc(name, args)
  if (error)
    throw new Error(
      error.message === 'task_closed'
        ? 'closed'
        : error.message === 'review_forbidden'
          ? 'access'
          : 'server',
    )
  return data as T
}

export async function feed(staff: boolean): Promise<Attempt[]> {
  if (!staff) {
    const { data, error } = await student.auth.getSession()
    if (error) throw Error('server')
    if (!data.session) return []
  }
  if (staff && !(await rpc<boolean>(true, 'qadam_is_curator'))) throw Error('access')
  const data = await rpc<Attempt[]>(staff, 'qadam_feed')
  return data.filter((item) => describe(item.key))
}
export async function login(email: string, password: string) {
  const { error } = await teacher.auth.signInWithPassword({ email, password })
  if (error) throw Error('access')
  try {
    return await feed(true)
  } catch (error) {
    await logout()
    throw error
  }
}
export async function logout() {
  const old = teacher
  teacher = client(true)
  await old.auth.stopAutoRefresh()
  await old.auth.signOut({ scope: 'local' })
}
export async function leave() {
  const { error } = await student.auth.signOut({ scope: 'local' })
  if (error) throw Error('server')
}
export async function submit(key: string, draft: Draft, consent: boolean) {
  if (!(await student.auth.getSession()).data.session) {
    const { error } = await student.auth.signInAnonymously()
    if (error) throw Error('server')
  }
  await rpc(false, 'qadam_submit', {
    p_key: key,
    p_answer: draft.answer,
    p_revision: draft.revision,
    p_checks: draft.checked,
    p_consent: consent,
  })
}
export async function review(id: string, f: Feedback) {
  await rpc(true, 'qadam_review', {
    p_id: id,
    p_decision: f.decision,
    p_completeness: f.completeness,
    p_understanding: f.understanding,
    p_quality: f.quality,
    p_comment: f.comment,
    p_recommendation: f.recommendation,
  })
}
export async function handoff(id: string, summary: string) {
  await rpc(true, 'qadam_prepare', { p_id: id, p_summary: summary })
}
