const JobDetails = ({ job, onApply }) => {
  return (
    <div className="p-4 sm:p-6 lg:p-8 relative">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-start justify-between mb-6 sm:mb-8 gap-4 lg:gap-0 animate-fade-in">
        <div className="flex-1">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 animate-slide-in-left">
            {job.title}
          </h2>

          <div
            className="flex flex-col sm:flex-row sm:items-start gap-4 animate-slide-in-left"
            style={{ animationDelay: "100ms" }}
          >
            {/* Company logo */}
            <div className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center bg-white rounded-lg border border-gray-200 p-2 transition-all duration-300 hover:shadow-lg hover:scale-105">
              <img
                src={job.logo}
                alt={job.company}
                className="max-w-full max-h-full object-contain"
              />
            </div>

            {/* Company details */}
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center sm:gap-3 mb-3">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900">
                  {job.company}
                </h3>
                <span className="flex items-center gap-1 text-sm text-gray-600">
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {job.location}
                </span>
              </div>

              <div className="flex flex-wrap gap-2 sm:gap-3 text-xs sm:text-sm">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full transition-all duration-300 hover:bg-blue-100 hover:text-blue-700 hover:scale-105">
                  {job.type}
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full transition-all duration-300 hover:bg-blue-100 hover:text-blue-700 hover:scale-105">
                  {job.remote ? "Remote" : "On-site"}
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full transition-all duration-300 hover:bg-blue-100 hover:text-blue-700 hover:scale-105">
                  {job.experience}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div
          className="flex items-center gap-2 sm:gap-3 lg:mt-16 animate-slide-in-right"
          style={{ animationDelay: "200ms" }}
        >
          <button
            onClick={onApply}
            className="flex-1 sm:flex-none px-4 sm:px-6 py-2.5 bg-blue-600 cursor-pointer text-white text-sm sm:text-base font-medium rounded-md hover:bg-blue-700 transition-all duration-300 hover:shadow-lg hover:shadow-blue-400/50 hover:scale-105 active:scale-95 relative overflow-hidden group"
          >
            <span className="relative z-10">Apply now</span>
            {/* Button shine effect */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-linear-to-r from-transparent via-white/20 to-transparent"></div>
          </button>

          <button className="p-2 hover:bg-gray-100 rounded-md transition-all duration-300 hover:scale-110 active:scale-95 group">
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600 transition-colors duration-300 group-hover:text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
              />
            </svg>
          </button>

          <button className="p-2 hover:bg-gray-100 rounded-md transition-all duration-300 hover:scale-110 active:scale-95 group">
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600 transition-colors duration-300 group-hover:text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Divider */}
      <div
        className="border-t border-gray-200 mb-6 animate-scale-in"
        style={{ animationDelay: "300ms" }}
      ></div>

      {/* Job content */}
      <div className="space-y-6 sm:space-y-8">
        {/* About this role */}
        <div className="animate-fade-in-up" style={{ animationDelay: "400ms" }}>
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 transition-colors duration-300 hover:text-blue-600">
            About this role
          </h3>
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
            {job.about}
          </p>
        </div>

        {/* Qualification */}
        <div className="animate-fade-in-up" style={{ animationDelay: "500ms" }}>
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 transition-colors duration-300 hover:text-blue-600">
            Qualification
          </h3>
          <ul className="space-y-2 sm:space-y-3">
            {job.qualifications.map((qual, index) => (
              <li
                key={index}
                className="flex gap-3 text-sm sm:text-base text-gray-700 animate-slide-in-item transition-all duration-300 hover:translate-x-1"
                style={{ animationDelay: `${600 + index * 50}ms` }}
              >
                <span className="text-blue-500 mt-1 font-bold transition-transform duration-300 hover:scale-125">
                  •
                </span>
                <span>{qual}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Responsibility */}
        <div className="animate-fade-in-up" style={{ animationDelay: "700ms" }}>
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 transition-colors duration-300 hover:text-blue-600">
            Responsibility
          </h3>
          <ul className="space-y-2 sm:space-y-3">
            {job.responsibilities.map((resp, index) => (
              <li
                key={index}
                className="flex gap-3 text-sm sm:text-base text-gray-700 animate-slide-in-item transition-all duration-300 hover:translate-x-1"
                style={{ animationDelay: `${800 + index * 50}ms` }}
              >
                <span className="text-blue-500 mt-1 font-bold transition-transform duration-300 hover:scale-125">
                  •
                </span>
                <span>{resp}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slide-in-left {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slide-in-right {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scaleX(0);
          }
          to {
            opacity: 1;
            transform: scaleX(1);
          }
        }

        @keyframes slide-in-item {
          from {
            opacity: 0;
            transform: translateX(-15px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }

        .animate-slide-in-left {
          animation: slide-in-left 0.6s ease-out forwards;
          opacity: 0;
        }

        .animate-slide-in-right {
          animation: slide-in-right 0.6s ease-out forwards;
          opacity: 0;
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
          opacity: 0;
        }

        .animate-scale-in {
          animation: scale-in 0.5s ease-out forwards;
          opacity: 0;
        }

        .animate-slide-in-item {
          animation: slide-in-item 0.4s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
};

export default JobDetails;
