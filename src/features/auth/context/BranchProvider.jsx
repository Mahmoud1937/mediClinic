import {useCallback, useEffect, useMemo, useState} from 'react'
import {useQuery, useQueryClient} from '@tanstack/react-query'
import {BranchContext} from './BranchContext'
import useAuth from '../hooks/useAuth'
import {hasClinicWideAccess} from '../utils/branchAccess'
import {getOwnBranchAccess} from '../../../shared/services/clinicDirectoryService'

function BranchSession({children, session}) {
  const user = session?.user
  const clinicWide = hasClinicWideAccess(user)
  const client = useQueryClient()
  const storageKey = user ? `clinic-branch-choice:${user.clinicId}:${user.id}:${session.expiresAt}` : null
  const [selectedId, setSelectedId] = useState(() => {
    try { return storageKey ? sessionStorage.getItem(storageKey) : null } catch { return null }
  })
  const access = useQuery({
    queryKey: ['branch-access', user?.clinicId, user?.id], queryFn: getOwnBranchAccess,
    enabled: !!user, staleTime: 30_000, retry: false,
  })
  useEffect(() => {
    if (!user) return
    const refresh = () => { void client.invalidateQueries({queryKey: ['branch-access']}) }
    const storage = event => { if (event.key === null || event.key?.startsWith('clinic-directory-preview-v1:')) refresh() }
    const unsubscribe = client.getQueryCache().subscribe(event => {
      if (event.type === 'updated' && event.action.type === 'success' && event.query.queryKey[0] === 'clinic-directory') refresh()
    })
    window.addEventListener('storage', storage)
    return () => { unsubscribe(); window.removeEventListener('storage', storage) }
  }, [client, user])
  const branches = useMemo(() => access.data ?? [], [access.data])
  const activeBranch = branches.find(branch => branch.id === selectedId) ?? null
  const selectBranch = useCallback(id => {
    if (id !== null && !branches.some(branch => branch.id === id)) return false
    if (id === null && !clinicWide) return false
    try {
      if (id === null) sessionStorage.removeItem(storageKey)
      else sessionStorage.setItem(storageKey, id)
    } catch { /* Keep this selection in memory when browser storage is unavailable. */ }
    setSelectedId(id)
    return true
  }, [branches, clinicWide, storageKey])
  const value = useMemo(() => ({
    branches, activeBranch, activeBranchId: activeBranch?.id ?? null,
    clinicWide, needsBranch: !!user && !clinicWide && !activeBranch,
    isPending: access.isPending, isError: access.isError, error: access.error,
    refetch: access.refetch, selectBranch,
  }), [branches, activeBranch, clinicWide, user, access.isPending, access.isError, access.error, access.refetch, selectBranch])
  return <BranchContext.Provider value={value}>{children}</BranchContext.Provider>
}

export default function BranchProvider({children}) {
  const {session} = useAuth()
  return <BranchSession key={session ? `${session.user.clinicId}:${session.user.id}:${session.expiresAt}` : 'signed-out'} session={session}>{children}</BranchSession>
}
