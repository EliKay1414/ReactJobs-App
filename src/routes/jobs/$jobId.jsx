import { createFileRoute } from '@tanstack/react-router'
import JobPage from '../../pages/JobPage';

export const Route = createFileRoute('/jobs/$jobId')({
  component: RouteComponent,
})

function RouteComponent() {
  return <>
  <JobPage/>
  </>
}
