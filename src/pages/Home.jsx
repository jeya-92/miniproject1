import { useState } from "react";
import jobs from "../data/jobs"; // Make sure this file exists
import { Link } from "react-router-dom";

function Home() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");

  // Safe filtering to avoid undefined fields
  const filteredJobs = jobs.filter((job) => {
    const jobTitle = job.title ? job.title.toLowerCase() : "";
    const jobCompany = job.company ? job.company.toLowerCase() : "";
    const jobLocation = job.location ? job.location.toLowerCase() : "";
    const jobType = job.type ? job.type.toLowerCase() : "";

    const searchLower = search.toLowerCase();
    const locationLower = location.toLowerCase();
    const typeLower = type.toLowerCase();

    return (
      (searchLower === "" || jobTitle.includes(searchLower) || jobCompany.includes(searchLower)) &&
      (locationLower === "" || jobLocation.includes(locationLower)) &&
      (typeLower === "" || jobType === typeLower)
    );
  });

  return (
    <div className="home-layout">
      {/* Left Column - Filters */}
      <div className="filters-box">
        <h3>Filter Jobs</h3>

        <label htmlFor="location">Location</label>
        <input
          id="location"
          type="text"
          placeholder="Filter by location..."
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <label htmlFor="type">Job Type</label>
        <select id="type" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">All Types</option>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
          <option value="Internship">Internship</option>
        </select>
      </div>

      {/* Right Column - Jobs */}
      <div className="jobs-box">
        <h2>Available Jobs</h2>

        <div className="search-bar">
          <input
            type="text"
            placeholder="Search by title or company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {filteredJobs.length > 0 ? (
          <div className="job-grid">
            {filteredJobs.map((job) => (
              <div key={job.id} className="job-card">
                <h3>{job.title}</h3>
                <p>{job.company} - {job.location}</p>
                <p><b>{job.type}</b></p>
                <Link to={`/job/${job.id}`}>View Details</Link>
              </div>
            ))}
          </div>
        ) : (
          <p>No jobs found</p>
        )}
      </div>
    </div>
  );
}

export default Home;
