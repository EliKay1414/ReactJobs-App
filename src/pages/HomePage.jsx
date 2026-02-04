import React from 'react'
import Hero from '../Components/Hero';
import HomeCards from '../Components/HomeCards';
import JobListing from '../Components/JobListing';
import JobListings from '../Components/JobListings';
import ViewAllJobs from '../Components/ViewAllJobs';

const HomePage = () => {
  return (
  <>
      <Hero />
      <HomeCards />
      <JobListings />
      <ViewAllJobs />
  </>
  )
}

export default HomePage
