import { BrowserRouter } from "react-router-dom"
import { Toaster } from "react-hot-toast"
import { QueryProvider } from "./lib/query"
import { AppRoutes } from "./routes"
import "./styles.css"

export default function App() {
  return (
    <BrowserRouter>
      <QueryProvider>
        <AppRoutes />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#fff',
              color: '#111827',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
              borderRadius: '12px',
              padding: '16px',
              fontSize: '14px',
              fontWeight: '500',
            },
            success: {
              iconTheme: {
                primary: '#16a34a',
                secondary: '#fff',
              },
            },
            error: {
              iconTheme: {
                primary: '#dc2626',
                secondary: '#fff',
              },
            },
          }}
        />
      </QueryProvider>
    </BrowserRouter>
  )
}

