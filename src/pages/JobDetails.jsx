import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import jobs from "../data/jobs";

function JobDetails() {
  const { id } = useParams();
  const job = jobs.find((j) => j.id === parseInt(id));
  const [applied, setApplied] = useState(false);
  const [jobApplicants, setJobApplicants] = useState([]);

  useEffect(() => {
    const allApplicants = JSON.parse(localStorage.getItem("applicants")) || {};
    if (allApplicants[id]) {
      setJobApplicants(allApplicants[id]);
    }
  }, [id]);

  if (!job) return <p>Job not found</p>;

  const handleApply = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;

    const allApplicants = JSON.parse(localStorage.getItem("applicants")) || {};
    if (!allApplicants[id]) allApplicants[id] = [];
    allApplicants[id].push({ name, email });
    localStorage.setItem("applicants", JSON.stringify(allApplicants));

    setJobApplicants(allApplicants[id]);
    setApplied(true);
    e.target.reset(); 
  };

  return (
    <div className="job-details">
      <h2>{job.title}</h2>
      <p><b>Company:</b> {job.company}</p>
      <p><b>Location:</b> {job.location}</p>
      <p><b>Type:</b> {job.type}</p>
      <p><b>Description:</b> {job.description}</p>

    
      {applied ? (
        <p style={{ color: "green", fontWeight: "bold" }}>✅ You applied successfully!</p>
      ) : (
        <form className="apply-form" onSubmit={handleApply}>
          <label htmlFor="name">Your Name</label>
          <input type="text" id="name" name="name" required />

          <label htmlFor="email">Your Email</label>
          <input type="email" id="email" name="email" required />

          <button type="submit">Apply</button>
        </form>
      )}

      
      {jobApplicants.length > 0 && (
        <div style={{ marginTop: "20px" }}>
          <h4>Applicants for this job:</h4>
          <ul>
            {jobApplicants.map((a, i) => (
              <li key={i}>{a.name} ({a.email})</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default JobDetails;
