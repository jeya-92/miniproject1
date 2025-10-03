import React from "react";

function JobCard({ job }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-5 hover:scale-105 transition-all duration-300">
      <img src={job.image} alt={job.company} className="w-12 h-12 mb-3" />
      <h2 className="text-xl font-bold">{job.title}</h2>
      <p className="text-gray-600">{job.company}</p>
      <p className="text-sm text-gray-500">{job.location} • {job.type}</p>
      <p className="mt-2 text-gray-700">{job.description}</p>
      <button className="mt-3 px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-lg shadow-md hover:opacity-90">
        Apply Now
      </button>
    </div>
  );
}

export default JobCard;
