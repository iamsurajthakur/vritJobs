import React from 'react';
import JobCard from './JobCard';

const JobList = ({ jobs, onJobClick }) => {
  return (
    <div>
      <h2 className="text-sm text-gray-600 mb-6">{jobs.length} Software Engineer Jobs</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {jobs.map((job) => (
          <JobCard 
            key={job.id} 
            job={job} 
            onClick={() => onJobClick(job)}
          />
        ))}
      </div>
    </div>
  );
};

export default JobList;
