import * as React from 'react'
import { createRootRoute, Outlet } from '@tanstack/react-router'
import Navbar from '../components/Navbar.js';
import { ToastContainer} from 'react-toastify';
import "react-toastify/ReactToastify.css"
import MainLayout from '../layouts/MainLayout.js';

export const Route = createRootRoute({
  component: MainLayout,
})

function RootComponent() {
  return (
    <>
      <Navbar />
      <Outlet />
      <ToastContainer />
    </>
  )
}
