import { Bookmark } from "lucide-react";

const JobCard = ({ job, onClick }) => {
  return (
    <div
      className="bg-white border border-gray-300 rounded-[28px] p-6 transition hover:shadow-md"
    >
      {/* Save Button */}
      <div className="flex justify-end">
        <button className="flex items-center gap-2 px-3 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-600 bg-gray-50 hover:bg-gray-100">
          save
          <Bookmark size={16} />
        </button>
      </div>

      {/* Company */}
      <p className="text-gray-700 text-lg mt-4">{job.company}</p>

      {/* Title */}
      <h3 className="text-lg font-semibold text-black mt-1 leading-snug">
        {job.title}
      </h3>

      {/* Tags */}
      <div className="flex gap-3 mt-4">
        <span className="px-4 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-sm">
          {job.type}
        </span>

        <span className="px-4 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-sm">
          {job.level}
        </span>
      </div>

      {/* Divider */}
      <div className="border-t mt-20 border-gray-200 my-3"></div>

      {/* Bottom Row */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-md font-semibold text-gray-900">
            {job.salary}
          </p>
          <p className="text-xs text-gray-400">{job.location}</p>
        </div>

        <button onClick={onClick} className="bg-blue-600 cursor-pointer text-white px-3 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition">
          Apply now
        </button>
      </div>
    </div>
  );
};

export default JobCard;
