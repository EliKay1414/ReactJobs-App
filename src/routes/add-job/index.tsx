import { createFileRoute } from '@tanstack/react-router'
import AddJobPage from '../../components/AddJobPage'

export const Route = createFileRoute('/add-job/')({
  component: AddJobPage,
})
