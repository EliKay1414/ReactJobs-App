import { createFileRoute } from '@tanstack/react-router'
import HomeCards from '../Components/HomeCards'
import Hero from '../Components/Hero';
import JobListings from '../Components/JobListings';


export const Route = createFileRoute('/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <>
    <Hero/>
    <HomeCards />
    <JobListings isHome />
  </>
}
