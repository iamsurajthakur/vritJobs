import { useState } from "react";
import { jobsData } from "./data/jobsData";
import Modal from "./components/Modal";
import JobList from "./components/JobList";
import SuccessModal from "./components/SuccessModal";
import JobDetails from "./components/JobDetails";

function App() {
  const [selectedJob, setSelectedJob] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [searchTerm, setSearchTerm] = useState("Software Engineer");
  const [location, setLocation] = useState("Nepal");
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [level] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const handleJobClick = (job) => {
    setSelectedJob(job);
  };

  const handleApply = () => {
    setSelectedJob(null);
    setShowSuccess(true);
  };

  const handleCloseDetails = () => {
    setSelectedJob(null);
  };

  const handleCloseSuccess = () => {
    setShowSuccess(false);
  };

  const filteredJobs = jobsData.filter((job) => {
    if (remoteOnly && !job.remote) return false;
    if (level !== "All" && !job.level.includes(level)) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <span className="font-bold text-xl">Vrit</span>
              <span className="ml-0.5 text-xl">Jobs</span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#" className="nav-link active">
                Jobs
              </a>
              <a href="#" className="nav-link">
                For Companies
              </a>
              <a href="#" className="nav-link">
                About
              </a>
              <a href="#" className="nav-link">
                Contact
              </a>
            </nav>

            {/* Profile + Mobile Menu Button */}
            <div className="flex items-center gap-2">
              {/* Profile Icon */}
              <button className="p-2 rounded-full bg-gray-100 hover:bg-gray-200">
                <svg
                  className="w-6 h-6 text-gray-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>

              {/* Hamburger */}
              <button
                className="md:hidden p-2"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                ☰
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {menuOpen && (
          <div
            style={{ fontFamily: "Inter, sans-serif" }}
            className="md:hidden border-t border-gray-200 px-4 pb-4"
          >
            <a href="#" className="block py-2 nav-link active">
              Jobs
            </a>
            <a href="#" className="block py-2 nav-link">
              For Companies
            </a>
            <a href="#" className="block py-2 nav-link">
              About
            </a>
            <a href="#" className="block py-2 nav-link">
              Contact
            </a>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="font-inter">
        {/* Hero Section */}
        <div className="bg-gray-100 h-70 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            {/* Title */}
            <h2 className="text-[42px] font-semibold text-gray-900 text-center mb-3">
              Available Jobs
            </h2>

            {/* Search Container */}
            <div className="bg-gray-200 rounded-xl p-5">
              {/* Search Row */}
              <div className="flex flex-col lg:flex-row gap-4 mb-6">
                {/* Search Input */}
                <div className="flex-1 flex items-center bg-white rounded-lg px-4 py-3">
                  <svg
                    className="w-5 h-5 text-gray-400 mr-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>

                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="flex-1 outline-none text-gray-900 font-medium"
                  />
                </div>

                {/* Location */}
                <div className="flex-1 flex items-center bg-white rounded-lg px-4 py-3">
                  <svg
                    className="w-5 h-5 text-gray-400 mr-3"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                      clipRule="evenodd"
                    />
                  </svg>

                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="flex-1 outline-none text-gray-900 font-medium"
                  />
                </div>

                {/* Button */}
                <button className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-sm hover:bg-blue-700 transition">
                  Find it now
                </button>
              </div>

              {/* Filters */}
              <div className="flex flex-wrap items-center gap-6">
                {/* Sort */}
                <div className="flex flex-col items-center gap-1">
                  <span className="text-sm font-bold -ml-15 text-gray-600">
                    Sort by:
                  </span>

                  <select className="px-4 py-2 bg-white rounded-lg text-sm border border-gray-200">
                    <option>Relevance</option>
                  </select>
                </div>

                {/* Type */}
                <div className="flex flex-col items-center gap-1">
                  <span className="text-sm font-bold -ml-15 text-gray-600">
                    Type:
                  </span>

                  <select className="px-4 py-2 bg-white rounded-lg text-sm border border-gray-200">
                    <option>Full Time</option>
                  </select>
                </div>

                {/* Remote */}
                <div className="flex items-center gap-2">
                  <span className="text-sm mt-5 text-gray-600">
                    Remote only
                  </span>

                  <button
                    onClick={() => setRemoteOnly(!remoteOnly)}
                    className={`relative mt-5 inline-flex h-6 w-11 items-center rounded-full transition ${
                      remoteOnly ? "bg-green-500" : "bg-gray-300"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                        remoteOnly ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>

                {/* Level */}
                <div className="flex flex-col items-center gap-2">
                  <span className="text-sm font-bold -ml-15 mt-1 text-gray-600">
                    Level:
                  </span>

                  <select className="px-5 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold">
                    <option>-------</option>
                  </select>
                </div>

                {/* Clear */}
                <button className="ml-auto mt-6 text-sm text-gray-600 hover:text-black">
                  Clear all
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Jobs Container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <JobList jobs={filteredJobs} onJobClick={handleJobClick} />
        </div>
      </main>

<footer className="px-6 md:px-16 lg:px-24 xl:px-32 w-full text-sm text-slate-500 bg-white pt-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-14">
                    <div className="sm:col-span-2 lg:col-span-1">
                       
                        <p className="text-sm/7 mt-6">VritJobs is a free and open-source Jobs searching jobs searching platform designed specifically for student's and working professional.</p>
                    </div>
                    <div className="flex flex-col lg:items-center lg:justify-center">
                        <div className="flex flex-col text-sm space-y-2.5">
                            <h2 className="font-semibold mb-5 text-gray-800">Company</h2>
                            <a className="hover:text-slate-600 transition" href="#">About us</a>
                            <a className="hover:text-slate-600 transition" href="#">Careers<span className="text-xs text-white bg-indigo-600 rounded-md ml-2 px-2 py-1">We’re hiring!</span></a>
                            <a className="hover:text-slate-600 transition" href="#">Contact us</a>
                            <a className="hover:text-slate-600 transition" href="#">Privacy policy</a>
                        </div>
                    </div>
                    <div>
                        <h2 className="font-semibold text-gray-800 mb-5">Subscribe to our newsletter</h2>
                        <div className="text-sm space-y-6 max-w-sm">
                            <p>The latest news, articles, and resources, sent to your inbox weekly.</p>
                            <div className="flex items-center justify-center gap-2 p-2 rounded-md bg-indigo-50">
                                <input className="focus:ring-2 bg-white ring-indigo-600 outline-none w-full max-w-64 py-2 rounded px-2" type="email" placeholder="Enter your email" />
                                <button className="bg-indigo-600 px-4 py-2 text-white rounded">Subscribe</button>
                            </div>
                        </div>
                    </div>
                </div>
                <p className="py-4 text-center border-t mt-6 border-slate-200">
                    Copyright 2025 © <a href="/">VritJobs</a> All Right Reserved.
                </p>
            </footer>

      {/* Job Details Modal */}
      <Modal isOpen={!!selectedJob} onClose={handleCloseDetails}>
        {selectedJob && (
          <JobDetails
            job={selectedJob}
            onApply={handleApply}
            onClose={handleCloseDetails}
          />
        )}
      </Modal>

      {/* Success Modal */}
      <SuccessModal isOpen={showSuccess} onClose={handleCloseSuccess} />
    </div>
  );
}

export default App;
