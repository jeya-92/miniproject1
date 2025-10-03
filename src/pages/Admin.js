import React from "react";

function Admin() {
  return (
    <div className="p-10 bg-white rounded-2xl shadow-lg">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      <p>Manage jobs, users, and employers from here.</p>
      <ul className="list-disc ml-5 mt-3">
        <li>View all job postings</li>
        <li>Monitor employer accounts</li>
        <li>Track user applications</li>
      </ul>
    </div>
  );
}

export default Admin;
