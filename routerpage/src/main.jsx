import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import Layout from './components/Layout.jsx'
import Home from './components/Home/Home.jsx'

import About from './components/About/About.jsx'
import BackendMessage from './components/BackendMessage.jsx'
import ProfileRoute from './components/Profile/ProfileRoute.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import Auth from './components/Auth/Auth.jsx'
const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        path: 'login',
        element: <Auth key="login" mode="login" />,
      },
      {
        path: 'signup',
        element: <Auth key="signup" mode="signup" />,
      },
      {
        path: '',
        element: <Home />,
      },
      {
        path: 'about',
        element: <About />,
      },
      {
        path: 'backend',
        element: <BackendMessage />,
      },
      {
        path: 'profile',
        element: <ProfileRoute />,
      },
    ],
  },
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>,
)
