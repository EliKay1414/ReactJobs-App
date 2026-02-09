import { createFileRoute } from '@tanstack/react-router'
import AddJobPage from '../../pages/AddJobPage'

export const Route = createFileRoute('/add-job/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
  <>
      {/* Add Job Form */}
      <>
        <AddJobPage/>
      </>

  </>)

}
