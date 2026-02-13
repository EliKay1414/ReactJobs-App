import { Outlet } from '@tanstack/react-router'
import Navbar from '@/components/Navbar.js'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

// Let TypeScript infer return type, or use React.FC
const MainLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <ToastContainer />
    </>
  )
}

export default MainLayout
