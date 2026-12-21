import { QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from 'react-router-dom'
import LanguageProvider from '../localization/LanguageProvider'
import queryClient from './queryClient'
import router from './router'
import AuthProvider from '../features/auth/context/AuthProvider'
import BranchProvider from '../features/auth/context/BranchProvider'
import { Toaster } from 'react-hot-toast'

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <AuthProvider><BranchProvider><RouterProvider router={router} /><Toaster position="top-right" /></BranchProvider></AuthProvider>
      </LanguageProvider>
    </QueryClientProvider>
  )
}
