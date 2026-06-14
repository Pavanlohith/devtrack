import { useEffect, useState } from "react";
import API from "../utils/api.js";
import { today, formatDate } from "../utils/date.js";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({ company: "", appliedDate: today(), role: "", status: "Applied", jobLink: "", notes: "" });

  useEffect(() => { fetchJobs(); }, []);

  const fetchJobs = async () => {
    const res = await API.get("/jobs");
    setJobs(res.data);
  };

  const addJob = async (e) => {
    e.preventDefault();
    if (!form.company.trim()) return alert("Company name is required");
    await API.post("/jobs", form);
    setForm({ company: "", appliedDate: today(), role: "", status: "Applied", jobLink: "", notes: "" });
    fetchJobs();
  };

  const updateStatus = async (job, status) => {
    await API.put(`/jobs/${job._id}`, { status });
    fetchJobs();
  };

  const deleteJob = async (id) => {
    await API.delete(`/jobs/${id}`);
    fetchJobs();
  };

  return (
    <div>
      <h1>Job Applications</h1>
      <form className="card form" onSubmit={addJob}>
        <input placeholder="Company *" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
        <input type="date" value={form.appliedDate} onChange={(e) => setForm({ ...form, appliedDate: e.target.value })} />
        <input placeholder="Role optional" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
        <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
          <option>Applied</option>
          <option>Shortlisted</option>
          <option>Interview</option>
          <option>Rejected</option>
          <option>Offer</option>
        </select>
        <input placeholder="Job link optional" value={form.jobLink} onChange={(e) => setForm({ ...form, jobLink: e.target.value })} />
        <input placeholder="Notes optional" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        <button>Add Job</button>
      </form>

      <div className="list">
        {jobs.map((job) => (
          <div className="card row" key={job._id}>
            <div>
              <h3>{job.company}</h3>
              <p>{job.role || "Role not added"}</p>
              <small>{formatDate(job.appliedDate)} | {job.status}</small>
              {job.jobLink && <p><a href={job.jobLink} target="_blank">Open Link</a></p>}
            </div>
            <div className="actions">
              <select value={job.status} onChange={(e) => updateStatus(job, e.target.value)}>
                <option>Applied</option>
                <option>Shortlisted</option>
                <option>Interview</option>
                <option>Rejected</option>
                <option>Offer</option>
              </select>
              <button className="danger" onClick={() => deleteJob(job._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Jobs;
