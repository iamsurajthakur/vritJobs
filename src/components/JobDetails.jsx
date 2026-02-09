const JobDetails = ({ job, onApply }) => {
  return (
    <div className="p-8 relative">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">{job.title}</h2>
          
          <div className="flex items-start gap-4">
            {/* Company logo */}
            <div className="w-16 h-16 flex items-center justify-center bg-white rounded-lg border border-gray-200 p-2">
              <img 
                src={job.logo} 
                alt={job.company} 
                className="max-w-full max-h-full object-contain"
              />
            </div>

            {/* Company details */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{job.company}</h3>
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  {job.location}
                </span>
              </div>
              <div className="flex gap-3 text-sm">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full">{job.type}</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full">{job.remote ? 'Remote' : 'On-site'}</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full">{job.experience}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex mt-15 items-center gap-3">
          <button
            onClick={onApply}
            className="px-6 py-2.5 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors"
          >
            Apply now
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-md transition-colors">
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-md transition-colors">
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Job content */}
      <div className="space-y-6">
        {/* About this role */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">About this role</h3>
          <p className="text-gray-700 leading-relaxed">{job.about}</p>
        </div>

        {/* Qualification */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Qualification</h3>
          <ul className="space-y-2">
            {job.qualifications.map((qual, index) => (
              <li key={index} className="flex gap-3 text-gray-700">
                <span className="text-gray-400 mt-1">•</span>
                <span>{qual}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Responsibility */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Responsibility</h3>
          <ul className="space-y-2">
            {job.responsibilities.map((resp, index) => (
              <li key={index} className="flex gap-3 text-gray-700">
                <span className="text-gray-400 mt-1">•</span>
                <span>{resp}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
