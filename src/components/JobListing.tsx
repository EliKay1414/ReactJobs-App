import { useState } from 'react'
import { FaMapMarker } from 'react-icons/fa'
import { Link } from '@tanstack/react-router'
import type { Job } from '../types/job.js'

interface JobListingProps {
  job: Job
}

const JobListing = ({ job }: JobListingProps) => {
  const [showFullDescription, setShowFullDescription] = useState(false)

  const description = showFullDescription
    ? job.description
    : job.description.substring(0, 90) + '...'

  return (
    <div className='bg-white rounded-xl shadow-md relative'>
      <div className='p-4'>
        <div className='text-gray-600 my-2'>{job.type}</div>
        <h3 className='text-xl font-bold'>{job.title}</h3>

        <p className='mb-5'>{description}</p>

        <button
          onClick={() => setShowFullDescription(prev => !prev)}
          className='text-indigo-500 mb-5'
        >
          {showFullDescription ? 'Less' : 'More'}
        </button>

        <h3 className='text-indigo-500 mb-2'>{job.salary} / Year</h3>

        <div className='flex justify-between items-center'>
          <div className='text-orange-700'>
            <FaMapMarker className='inline mr-1' />
            {job.location}
          </div>

          <Link
            to="/jobs/$jobId"
            params={{ jobId: job.id }}
            className='bg-indigo-500 text-white px-4 py-2 rounded-lg'
          >
            Read More
          </Link>
        </div>
      </div>
    </div>
  )
}

export default JobListing
