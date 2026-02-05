import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect } from 'react';
import JobListings from '../Components/JobListings';

export const Route = createFileRoute('/Joblisting')({
  component: RouteComponent,
})

function RouteComponent() {
  return <>
     <JobListings/>
  </>
}

