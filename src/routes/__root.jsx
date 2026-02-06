import * as React from 'react'
import { createRootRoute, Outlet } from '@tanstack/react-router'
import Navbar from '../components/Navbar';
import Hero from '../Components/Hero';
import JobListings from '../Components/JobListings';

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  return (
    <>
      <Navbar />
      <Hero />
      <JobListings />
      <Outlet />
    </>
  )
}
