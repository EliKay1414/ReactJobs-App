import { createFileRoute } from '@tanstack/react-router';

import AddJobPage from '../pages/AddJobPage';

import Navbar from '../components/Navbar';


export const Route = createFileRoute('/add-job')({
  component: AddJobPage,
})

function RouteComponent() {
  return <>

  </>
}
