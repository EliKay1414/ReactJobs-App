import { createFileRoute } from '@tanstack/react-router'
import HomeCards from '../components/HomeCards.js'
import Hero from '../components/Hero.js';
import JobListings from '../components/JobListings.js';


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
