import JobListings from '../../Components/JobListings'
import {createFileRoute} from '@tanstack/react-router';



export const Route = createFileRoute('/jobs/')({
  component: JobsPage,
})

function JobsPage() {
  return <>
    <section className="bg-blue-50 px-4 py-6">
      <JobListings />
    </section>
  </>
}
