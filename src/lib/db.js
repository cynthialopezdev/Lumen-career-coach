import { getSupabase } from './supabase.js'

/**
 * Data-access layer over Supabase Postgres.
 * Maps DB rows to the shapes the dashboard UI already expects, so components
 * don't change. RLS guarantees every query is scoped to the signed-in user.
 */

function fmtDate(d) {
  if (!d) return ''
  const date = new Date(d)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

async function client() {
  const sb = await getSupabase()
  if (!sb) throw new Error('Supabase is not configured.')
  return sb
}

async function currentUserId(sb) {
  const {
    data: { user },
  } = await sb.auth.getUser()
  if (!user) throw new Error('Not signed in.')
  return user.id
}

// ---------- Applications ----------

const mapApplication = (r) => ({
  id: r.id,
  company: r.company,
  role: r.role,
  match: r.match_score,
  status: r.status,
  date: fmtDate(r.applied_on),
})

export async function listApplications() {
  const sb = await client()
  const { data, error } = await sb
    .from('applications')
    .select('*')
    .order('applied_on', { ascending: false })
  if (error) throw error
  return data.map(mapApplication)
}

export async function addApplication({ company, role, match, status }) {
  const sb = await client()
  const user_id = await currentUserId(sb)
  const { data, error } = await sb
    .from('applications')
    .insert({
      user_id,
      company,
      role: role || null,
      match_score: match === '' || match == null ? null : Number(match),
      status: status || 'Applied',
    })
    .select()
    .single()
  if (error) throw error
  return mapApplication(data)
}

export async function deleteApplication(id) {
  const sb = await client()
  const { error } = await sb.from('applications').delete().eq('id', id)
  if (error) throw error
}

// ---------- Scans (used by the AI engine step) ----------

const mapScan = (r) => ({
  id: r.id,
  company: r.company,
  role: r.role,
  match: r.match_score,
  keywords: r.keywords || [],
  fixes: r.fixes || [],
  date: fmtDate(r.created_at),
})

export async function listScans() {
  const sb = await client()
  const { data, error } = await sb
    .from('scans')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data.map(mapScan)
}

export async function saveScan({ company, role, matchScore, keywords, fixes }) {
  const sb = await client()
  const user_id = await currentUserId(sb)
  const { data, error } = await sb
    .from('scans')
    .insert({
      user_id,
      company: company || null,
      role: role || null,
      match_score: matchScore ?? null,
      keywords: keywords ?? [],
      fixes: fixes ?? [],
    })
    .select()
    .single()
  if (error) throw error
  return mapScan(data)
}

// ---------- Profile ----------

export async function getProfile() {
  const sb = await client()
  const user_id = await currentUserId(sb)
  const { data, error } = await sb.from('profiles').select('*').eq('id', user_id).maybeSingle()
  if (error) throw error
  return data || { id: user_id, full_name: '', target_role: '', plan: 'free' }
}

export async function updateProfile({ fullName, targetRole }) {
  const sb = await client()
  const user_id = await currentUserId(sb)
  const { data, error } = await sb
    .from('profiles')
    .upsert({ id: user_id, full_name: fullName, target_role: targetRole })
    .select()
    .single()
  if (error) throw error
  return data
}

// ---------- Resumes ----------

const mapResume = (r) => ({
  id: r.id,
  title: r.title || 'Untitled resume',
  content: r.content || '',
  date: fmtDate(r.updated_at || r.created_at),
})

export async function listResumes() {
  const sb = await client()
  const { data, error } = await sb
    .from('resumes')
    .select('*')
    .order('updated_at', { ascending: false })
  if (error) throw error
  return data.map(mapResume)
}

export async function addResume({ title, content }) {
  const sb = await client()
  const user_id = await currentUserId(sb)
  const { data, error } = await sb
    .from('resumes')
    .insert({ user_id, title: title || 'Untitled resume', content: content || '' })
    .select()
    .single()
  if (error) throw error
  return mapResume(data)
}

export async function deleteResume(id) {
  const sb = await client()
  const { error } = await sb.from('resumes').delete().eq('id', id)
  if (error) throw error
}

// ---------- Campus demo leads (public, no auth required) ----------

export async function submitLead({ name, workEmail, institution, role, cohortSize, message }) {
  const sb = await client()
  const { error } = await sb.from('leads').insert({
    name,
    work_email: workEmail,
    institution,
    role: role || null,
    cohort_size: cohortSize || null,
    message: message || null,
  })
  if (error) throw error
}
