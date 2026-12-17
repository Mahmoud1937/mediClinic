import { QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from 'react-router-dom'
import LanguageProvider from '../localization/LanguageProvider'
import queryClient from './queryClient'
import router from './router'
import AuthProvider from '../features/auth/context/AuthProvider'
import { Toaster } from 'react-hot-toast'

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <AuthProvider><RouterProvider router={router} /><Toaster position="top-right" /></AuthProvider>
      </LanguageProvider>
    </QueryClientProvider>
  )
}
