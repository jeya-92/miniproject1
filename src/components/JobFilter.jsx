import { useState } from "react";

export default function JobFilter({ onFilter }) {
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");

  const handleFilter = () => {
    onFilter({ location, type });
  };

  return (
    <div className="flex flex-wrap gap-4 mb-6">
      <select
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        className="p-2 border rounded"
      >
        <option value="">All Locations</option>
        <option value="Remote">Remote</option>
        <option value="New York, USA">New York, USA</option>
        <option value="San Francisco, USA">San Francisco, USA</option>
      </select>

      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="p-2 border rounded"
      >
        <option value="">All Types</option>
        <option value="Full-time">Full-time</option>
        <option value="Part-time">Part-time</option>
      </select>

      <button
        onClick={handleFilter}
        className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
      >
        Apply Filters
      </button>
    </div>
  );
}
