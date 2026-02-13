import type { Job } from '../types/job.js'

const API_URL = 'http://localhost:8000/jobs'

export const getJobs = async (): Promise<Job[]> => {
  const res = await fetch(API_URL)
  if (!res.ok) throw new Error('Failed to fetch jobs')
  return res.json()
}

export const getJob = async (id: string): Promise<Job> => {
  const res = await fetch(`${API_URL}/${id}`)
  if (!res.ok) throw new Error('Job not found')
  return res.json()
}
