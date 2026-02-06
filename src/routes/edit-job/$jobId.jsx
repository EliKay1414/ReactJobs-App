import { createFileRoute } from '@tanstack/react-router'
import EditJobPage from './pages/EditJobPage';

export const Route = createFileRoute('/edit-job/$jobId')({
  component: EditJobPage,
})

function RouteComponent() {
  return <>
    <EditJobPage/>
  </>
}
