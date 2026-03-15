import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from 'react-router-dom'
import './app/global.css'
import { routes } from './app/App'

createRoot(document.getElementById('root')).render(
    <QueryClientProvider client={new QueryClient()}>
        <RouterProvider router={routes} />
    </QueryClientProvider>
)