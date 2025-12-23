import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Questions from './questions.jsx'

const router=createBrowserRouter([
    {
        path:'/',
        element: <App></App>
    },
    {
        path:'/quiz/:tech/:num',
        element: <Questions></Questions>
    }
])
createRoot(document.getElementById('root')).render(
    <RouterProvider router={router}></RouterProvider>
)
