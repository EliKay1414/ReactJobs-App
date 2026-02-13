import { useState } from 'react'
import { toast } from 'react-toastify'
import type { Job } from '../types/job.js';

const initialState: Job = {
  title: '',
  type: 'Full-Time',
  description: '',
  location: '',
  salary: '',
  company: {
    name: '',
    description: '',
    contactEmail: '',
    contactPhone: '',
  },
}

export default function AddJobPage() {
  const [formData, setFormData] = useState<Job>(initialState)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target

    if (name.startsWith('company.')) {
      const field = name.split('.')[1] as keyof Job['company']

      setFormData(prev => ({
        ...prev,
        company: {
          ...prev.company,
          [field]: value,
        },
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value,
      }))
    }
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    console.log('Submitting:', formData)
    toast.success('Job added successfully!')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        name="title"
        value={formData.title}
        onChange={handleChange}
        placeholder="Job Title"
      />

      <select
        name="type"
        value={formData.type}
        onChange={handleChange}
      >
        <option value="Full-Time">Full-Time</option>
        <option value="Part-Time">Part-Time</option>
        <option value="Remote">Remote</option>
        <option value="Internship">Internship</option>
      </select>

      <textarea
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="Description"
      />

      <input
        name="location"
        value={formData.location}
        onChange={handleChange}
        placeholder="Location"
      />

      <input
        name="salary"
        value={formData.salary}
        onChange={handleChange}
        placeholder="Salary"
      />

      <input
        name="company.name"
        value={formData.company.name}
        onChange={handleChange}
        placeholder="Company Name"
      />

      <button type="submit">Add Job</button>
    </form>
  )
}
