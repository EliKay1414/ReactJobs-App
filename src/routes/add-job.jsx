import { createFileRoute } from '@tanstack/react-router';
import AddJobPage from '../pages/AddJobPage';
import { Outlet, createRootRoute } from '@tanstack/react-router'
import Navbar from '../components/Navbar';
import MainLayout from '../Layouts/MainLayout';

export const Route = createFileRoute('/add-job')({
  component: AddJobPage,
})

function RouteComponent() {
  return <>


  </>
}
