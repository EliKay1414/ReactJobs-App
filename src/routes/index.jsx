import { createFileRoute } from '@tanstack/react-router'
import HomeCards from '../Components/HomeCards'
export const Route = createFileRoute('/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <>
        <HomeCards/>
  </>
}
