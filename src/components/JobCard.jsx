import { Bookmark } from "lucide-react";
import { useState } from "react";

const JobCard = ({ job, onClick }) => {
  const [, setIsHovered] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  return (
    <div
      className="bg-white border border-gray-300 rounded-[28px] p-6 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-100 hover:-translate-y-2 hover:border-blue-200 relative overflow-hidden group animate-fade-in-up"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="absolute inset-0 bg-linear-to-br from-blue-50/0 via-purple-50/0 to-pink-50/0 group-hover:from-blue-50/30 group-hover:via-purple-50/20 group-hover:to-pink-50/30 transition-all duration-700 rounded-[28px] pointer-events-none"></div>

      {/* Shine Effect */}
      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-linear-to-r from-transparent via-white/20 to-transparent skew-x-12 pointer-events-none"></div>

      <div className="relative z-10">
        {/* Save Button */}
        <div
          className="flex justify-end animate-slide-in-right"
          style={{ animationDelay: "100ms" }}
        >
          <button
            onClick={() => setIsSaved(!isSaved)}
            className="flex cursor-pointer items-center gap-2 px-3 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-600 bg-gray-50 hover:bg-gray-100 transition-all duration-300 hover:scale-105 hover:shadow-md active:scale-95"
          >
            save
            <Bookmark
              size={16}
              className={`transition-all duration-300 ${
                isSaved
                  ? "fill-blue-600 text-blue-600 scale-110"
                  : "hover:text-blue-600 hover:scale-110"
              }`}
            />
          </button>
        </div>

        {/* Company */}
        <p
          className="text-gray-700 text-lg mt-4 animate-slide-in-left"
          style={{ animationDelay: "200ms" }}
        >
          {job.company}
        </p>

        {/* Title */}
        <h3
          className="text-lg font-semibold text-black mt-1 leading-snug transition-colors duration-300 group-hover:text-blue-600 animate-slide-in-left"
          style={{ animationDelay: "300ms" }}
        >
          {job.title}
        </h3>

        {/* Tags */}
        <div
          className="flex gap-3 mt-4 animate-slide-in-left"
          style={{ animationDelay: "400ms" }}
        >
          <span className="px-4 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-sm transition-all duration-300 hover:bg-blue-100 hover:text-blue-700 hover:scale-105 hover:-rotate-1">
            {job.type}
          </span>

          <span className="px-4 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-sm transition-all duration-300 hover:bg-blue-100 hover:text-blue-700 hover:scale-105 hover:rotate-1">
            {job.level}
          </span>
        </div>

        {/* Divider */}
        <div
          className="border-t mt-20 border-gray-200 my-3 transition-all duration-500 group-hover:border-blue-300 animate-scale-in"
          style={{ animationDelay: "500ms" }}
        ></div>

        {/* Bottom Row */}
        <div
          className="flex items-center justify-between animate-slide-in-up"
          style={{ animationDelay: "600ms" }}
        >
          <div className="transition-transform duration-300 group-hover:translate-x-1">
            <p className="text-md font-semibold text-gray-900 transition-colors duration-300 group-hover:text-blue-700">
              {job.salary}
            </p>
            <p className="text-xs text-gray-400">{job.location}</p>
          </div>

          <button
            onClick={onClick}
            className="bg-blue-600 cursor-pointer text-white px-3 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-300 active:scale-95 relative overflow-hidden group/btn"
          >
            <span className="relative z-10">Apply now</span>
            {/* Button shine effect */}
            <div className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-500 bg-linear-to-r from-transparent via-white/30 to-transparent"></div>
          </button>
        </div>
      </div>

      <style jsx>{`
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

        @keyframes slide-in-right {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slide-in-left {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slide-in-up {
          from {
            opacity: 0;
            transform: translateY(10px);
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

        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }

        .animate-slide-in-right {
          animation: slide-in-right 0.5s ease-out forwards;
          opacity: 0;
        }

        .animate-slide-in-left {
          animation: slide-in-left 0.5s ease-out forwards;
          opacity: 0;
        }

        .animate-slide-in-up {
          animation: slide-in-up 0.5s ease-out forwards;
          opacity: 0;
        }

        .animate-scale-in {
          animation: scale-in 0.5s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
};

export default JobCard;
