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
      <header className="bg-white border-b z-10 sticky top-0 border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            {/* Logo */}
            <div className="flex items-center">
              <span className="font-bold text-lg sm:text-xl">Vrit</span>
              <span className="ml-0.5 text-lg sm:text-xl">Jobs</span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
              <a href="#" className="nav-link active text-sm lg:text-base">
                Jobs
              </a>
              <a href="#" className="nav-link text-sm lg:text-base">
                For Companies
              </a>
              <a href="#" className="nav-link text-sm lg:text-base">
                About
              </a>
              <a href="#" className="nav-link text-sm lg:text-base">
                Contact
              </a>
            </nav>

            {/* Profile + Mobile Menu Button */}
            <div className="flex items-center gap-2">
              {/* Profile Icon */}
              <button className="p-1.5 sm:p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
                <svg
                  className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600"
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
                className="md:hidden p-2 text-gray-600 hover:text-gray-900 transition-colors"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {menuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {menuOpen && (
          <div
            style={{ fontFamily: "Inter, sans-serif" }}
            className="md:hidden border-t border-gray-200 px-4 py-2 bg-white animate-slide-down"
          >
            <a
              href="#"
              className="block py-3 nav-link active border-b border-gray-100"
            >
              Jobs
            </a>
            <a
              href="#"
              className="block py-3 nav-link border-b border-gray-100"
            >
              For Companies
            </a>
            <a
              href="#"
              className="block py-3 nav-link border-b border-gray-100"
            >
              About
            </a>
            <a href="#" className="block py-3 nav-link">
              Contact
            </a>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="font-inter">
        {/* Hero Section */}
        <div className="bg-gray-100 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
            {/* Title */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-semibold text-gray-900 text-center mb-4 sm:mb-6">
              Available Jobs
            </h2>

            {/* Search Container */}
            <div className="bg-gray-200 rounded-xl p-3 sm:p-4 lg:p-5 animate-fade-in">
              {/* Search Row */}
              <div className="flex flex-col lg:flex-row gap-3 sm:gap-4 mb-4 sm:mb-6">
                {/* Search Input */}
                <div className="flex-1 flex items-center bg-white rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 transition-all duration-300 hover:shadow-lg hover:shadow-gray-300/50 focus-within:shadow-lg focus-within:shadow-blue-200/50 focus-within:ring-2 focus-within:ring-blue-500/20 animate-slide-in-left group">
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 mr-2 sm:mr-3 shrink-0 transition-all duration-300 group-focus-within:text-blue-500 group-focus-within:scale-110"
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
                    className="flex-1 outline-none text-sm sm:text-base text-gray-900 font-medium placeholder:text-gray-400 transition-all duration-200"
                    placeholder="Job title or keyword"
                  />
                </div>

                {/* Location */}
                <div className="flex-1 flex items-center bg-white rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 transition-all duration-300 hover:shadow-lg hover:shadow-gray-300/50 focus-within:shadow-lg focus-within:shadow-blue-200/50 focus-within:ring-2 focus-within:ring-blue-500/20 animate-slide-in-right group">
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 mr-2 sm:mr-3 shrink-0 transition-all duration-300 group-focus-within:text-blue-500 group-focus-within:scale-110"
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
                    className="flex-1 outline-none text-sm sm:text-base text-gray-900 font-medium placeholder:text-gray-400 transition-all duration-200"
                    placeholder="City or remote"
                  />
                </div>

                {/* Button */}
                <button className="w-full lg:w-auto px-6 sm:px-8 py-2.5 sm:py-3 bg-blue-600 text-white text-sm sm:text-base font-semibold rounded-lg shadow-sm hover:bg-blue-700 transition-all duration-300 hover:shadow-xl hover:shadow-blue-400/50 hover:scale-[1.02] active:scale-95 animate-fade-in-up relative overflow-hidden group/btn">
                  <span className="relative z-10">Find it now</span>
                  {/* Button shine effect */}
                  <div className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 bg-linear-to-r from-transparent via-white/20 to-transparent"></div>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-4 sm:gap-6 animate-slide-up">
                {/* Sort */}
                <div
                  className="flex flex-col items-start gap-1 animate-fade-in"
                  style={{ animationDelay: "100ms" }}
                >
                  <span className="text-xs sm:text-sm font-bold text-gray-600">
                    Sort by:
                  </span>

                  <select className="px-3 sm:px-4 py-2 bg-white rounded-lg text-xs sm:text-sm border border-gray-200 transition-all duration-300 hover:border-blue-400 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer">
                    <option>Relevance</option>
                    <option>Date Posted</option>
                    <option>Salary</option>
                  </select>
                </div>

                {/* Type */}
                <div
                  className="flex flex-col items-start gap-1 animate-fade-in"
                  style={{ animationDelay: "200ms" }}
                >
                  <span className="text-xs sm:text-sm font-bold text-gray-600">
                    Type:
                  </span>

                  <select className="px-3 sm:px-4 py-2 bg-white rounded-lg text-xs sm:text-sm border border-gray-200 transition-all duration-300 hover:border-blue-400 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer">
                    <option>Full Time</option>
                    <option>Part Time</option>
                    <option>Contract</option>
                  </select>
                </div>

                {/* Remote */}
                <div
                  className="flex items-center gap-2 animate-fade-in"
                  style={{ animationDelay: "300ms" }}
                >
                  <span className="text-xs sm:text-sm mt-5 text-gray-600 transition-colors duration-300 hover:text-gray-900">
                    Remote only
                  </span>

                  <button
                    onClick={() => setRemoteOnly(!remoteOnly)}
                    className={`relative mt-5 inline-flex h-6 w-11 items-center rounded-full transition-all duration-500 ease-in-out hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                      remoteOnly
                        ? "bg-green-500 focus:ring-green-500 shadow-lg shadow-green-500/50"
                        : "bg-gray-300 focus:ring-gray-400 hover:bg-gray-400"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-all duration-500 ease-in-out shadow-md ${
                        remoteOnly ? "translate-x-6 scale-110" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>

                {/* Level */}
                <div
                  className="flex flex-col items-start gap-2 animate-fade-in"
                  style={{ animationDelay: "400ms" }}
                >
                  <span className="text-xs sm:text-sm font-bold mt-1 text-gray-600">
                    Level:
                  </span>

                  <select className="px-4 sm:px-5 py-2 bg-blue-600 text-white rounded-lg text-xs sm:text-sm font-semibold transition-all duration-300 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-400/50 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:ring-offset-2 cursor-pointer">
                    <option>-------</option>
                    <option>Entry</option>
                    <option>Mid</option>
                    <option>Senior</option>
                  </select>
                </div>

                {/* Clear */}
                <button
                  className="ml-auto mt-6 text-xs sm:text-sm text-gray-600 hover:text-black transition-all duration-300 hover:scale-105 hover:underline underline-offset-4 animate-fade-in"
                  style={{ animationDelay: "500ms" }}
                >
                  Clear all
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Jobs Container */}
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
          <JobList jobs={filteredJobs} onJobClick={handleJobClick} />
        </div>
      </main>

      {/* Footer */}
      <footer className="px-4 sm:px-6 md:px-16 lg:px-24 xl:px-32 w-full text-xs sm:text-sm text-slate-500 bg-white pt-8 sm:pt-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-14">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center mb-4">
              <span className="font-bold text-lg sm:text-xl">Vrit</span>
              <span className="ml-0.5 text-lg sm:text-xl">Jobs</span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed">
              VritJobs is a free and open-source Jobs searching platform
              designed specifically for students and working professionals.
            </p>
          </div>

          <div className="flex flex-col lg:items-center lg:justify-center">
            <div className="flex flex-col text-xs sm:text-sm space-y-2.5">
              <h2 className="font-semibold mb-3 sm:mb-5 text-gray-800 text-sm sm:text-base">
                Company
              </h2>
              <a className="hover:text-slate-600 transition" href="#">
                About us
              </a>
              <a
                className="hover:text-slate-600 transition flex items-center flex-wrap"
                href="#"
              >
                Careers
                <span className="text-xs text-white bg-indigo-600 rounded-md ml-2 px-2 py-0.5 sm:py-1">
                  We're hiring!
                </span>
              </a>
              <a className="hover:text-slate-600 transition" href="#">
                Contact us
              </a>
              <a className="hover:text-slate-600 transition" href="#">
                Privacy policy
              </a>
            </div>
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <h2 className="font-semibold text-gray-800 mb-3 sm:mb-5 text-sm sm:text-base">
              Subscribe to our newsletter
            </h2>
            <div className="text-xs sm:text-sm space-y-4 sm:space-y-6">
              <p>
                The latest news, articles, and resources, sent to your inbox
                weekly.
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-2 rounded-md bg-indigo-50">
                <input
                  className="focus:ring-2 bg-white ring-indigo-600 outline-none w-full py-2 rounded px-2 text-xs sm:text-sm"
                  type="email"
                  placeholder="Enter your email"
                />
                <button className="bg-indigo-600 px-4 py-2 text-white rounded text-xs sm:text-sm font-medium hover:bg-indigo-700 transition-colors whitespace-nowrap">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        <p className="py-3 sm:py-4 text-center border-t mt-6 sm:mt-8 border-slate-200 text-xs sm:text-sm">
          Copyright 2025 ©{" "}
          <a href="/" className="hover:text-slate-700 transition">
            VritJobs
          </a>{" "}
          All Rights Reserved.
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
