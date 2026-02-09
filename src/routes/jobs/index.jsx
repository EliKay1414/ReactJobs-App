import { createFileRoute } from '@tanstack/react-router'
import JobListings from '../../Components/JobListings'

export const Route = createFileRoute('/jobs/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <>
    <section className="bg-blue-50 px-4 py-6">
      <JobListings />
    </section>
  </>
}
