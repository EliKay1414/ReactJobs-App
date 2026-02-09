import { createFileRoute } from '@tanstack/react-router'
import { useParams } from '@tanstack/react-router'
import  EditJobPage  from '../../components/EditJobPage'
import { useEffect, useState } from 'react'



export const Route = createFileRoute('/edit-job/$jobId')({
  component: RouteComponent,
})

function RouteComponent() {
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const jobId = useParams({from: "/edit-job/$jobId"})?.jobId

  useEffect(() => {
  const fetchJob = async () => {
      try {
        setLoading(true);
        const res = await fetch(`/api/jobs/${jobId}`);
        if (!res.ok) {
          throw new Error('Failed to fetch job data');
        }
        const data = await res.json();
        setJob(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [jobId]);

  console.log('Job data:', job);
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!job) return <p>No job found.</p>;

  return <>
  <p>This id {jobId}</p>
    <EditJobPage job={job} />
  </>
}
