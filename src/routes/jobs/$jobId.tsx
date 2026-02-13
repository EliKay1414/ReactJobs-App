import { createFileRoute, useParams } from '@tanstack/react-router'
import JobPage from '../../Components/JobPage.js';
import { useEffect } from 'react';

export const Route = createFileRoute('/jobs/$jobId')({
  component: RouteComponent,
})


function RouteComponent() {

  const jobId = useParams({from: "/jobs/$jobId"}).jobId;

  return <>

    <JobPage jobId={jobId}/>
  </>
}
