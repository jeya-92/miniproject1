import { useState, useEffect } from "react";

function Dashboard() {
  const role = localStorage.getItem("role") || "user";
  const [jobs, setJobs] = useState([]);
  const [allApplicants, setAllApplicants] = useState({});

  useEffect(() => {
    const applicants = JSON.parse(localStorage.getItem("applicants")) || {};
    setAllApplicants(applicants);
  }, []);

  const handlePostJob = (e) => {
    e.preventDefault();
    const newJob = {
      id: Date.now(), 
      title: e.target.title.value,
      description: e.target.description.value,
    };
    setJobs([...jobs, newJob]);
    e.target.reset(); 
  };

  return (
    <div className="dashboard-container">
      <h2>{role === "employer" ? "Employer Dashboard" : "User Dashboard"}</h2>

      {role === "employer" ? (
        <>
          <form className="job-post-form" onSubmit={handlePostJob}>
            <label htmlFor="title">Job Title</label>
            <input type="text" id="title" name="title" placeholder="Enter job title" required />

            <label htmlFor="description">Job Description</label>
            <textarea
              id="description"
              name="description"
              placeholder="Enter job description"
              rows="4"
              required
            ></textarea>

            <button type="submit">Post Job</button>
          </form>

          
          <h3>Posted Jobs</h3>
          {jobs.length === 0 ? (
            <p>No jobs posted yet</p>
          ) : (
            jobs.map((job) => (
              <div key={job.id} className="job-card-dashboard">
                <h4>{job.title}</h4>
                <p>{job.description}</p>

                <h5>Applicants:</h5>
                {allApplicants[job.id] ? (
                  <ul>
                    {allApplicants[job.id].map((a, i) => (
                      <li key={i}>{a.name} ({a.email})</li>
                    ))}
                  </ul>
                ) : (
                  <p>No applicants yet</p>
                )}
              </div>
            ))
          )}
        </>
      ) : (
        <p>Go to Home and apply for jobs!</p>
      )}
    </div>
  );
}

export default Dashboard;
