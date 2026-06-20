import { useCallback, useEffect, useState } from 'react'
import { isSupabaseConfigured } from '../lib/supabase.js'
import { listApplications, addApplication, deleteApplication } from '../lib/db.js'
import { APPLICATIONS as MOCK_APPLICATIONS } from './data.js'

/**
 * Applications data source.
 * - Configured (Supabase): real per-user rows from Postgres, with create/delete.
 * - Not configured: the mock dataset, so the app still demos without a backend.
 */
export default function useApplications() {
  const [apps, setApps] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const reload = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setApps(MOCK_APPLICATIONS)
      setLoading(false)
      return
    }
    setLoading(true)
    setError('')
    try {
      setApps(await listApplications())
    } catch (e) {
      // Most common cause before setup: the schema hasn't been run yet.
      setError(
        /relation .* does not exist|table/i.test(e.message || '')
          ? 'Tables not found — run supabase/schema.sql in the Supabase SQL Editor.'
          : e.message || 'Could not load applications.',
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    reload()
  }, [reload])

  const add = useCallback(
    async (app) => {
      if (!isSupabaseConfigured) {
        setApps((prev) => [{ id: crypto.randomUUID(), date: 'Today', ...app }, ...prev])
        return
      }
      const created = await addApplication(app)
      setApps((prev) => [created, ...prev])
    },
    [],
  )

  const remove = useCallback(
    async (id) => {
      if (isSupabaseConfigured) await deleteApplication(id)
      setApps((prev) => prev.filter((a) => a.id !== id))
    },
    [],
  )

  return { apps, loading, error, reload, add, remove, live: isSupabaseConfigured }
}
