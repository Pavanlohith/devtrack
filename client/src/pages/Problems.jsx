import { useEffect, useState } from "react";
import API from "../utils/api.js";
import { today, formatDate } from "../utils/date.js";

function Problems() {
  const [problems, setProblems] = useState([]);
  const [form, setForm] = useState({ count: 1, date: today(), problemName: "", platform: "", topic: "", difficulty: "", notes: "" });

  useEffect(() => { fetchProblems(); }, []);

  const fetchProblems = async () => {
    const res = await API.get("/problems");
    setProblems(res.data);
  };

  const addProblem = async (e) => {
    e.preventDefault();
    if (!form.count || Number(form.count) <= 0) return alert("Count is required");
    await API.post("/problems", form);
    setForm({ count: 1, date: today(), problemName: "", platform: "", topic: "", difficulty: "", notes: "" });
    fetchProblems();
  };

  const deleteProblem = async (id) => {
    await API.delete(`/problems/${id}`);
    fetchProblems();
  };

  return (
    <div>
      <h1>Problems Solved</h1>
      <form className="card form" onSubmit={addProblem}>
        <input type="number" min="1" placeholder="Count *" value={form.count} onChange={(e) => setForm({ ...form, count: e.target.value })} />
        <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
        <input placeholder="Problem name optional" value={form.problemName} onChange={(e) => setForm({ ...form, problemName: e.target.value })} />
        <input placeholder="Platform optional" value={form.platform} onChange={(e) => setForm({ ...form, platform: e.target.value })} />
        <input placeholder="Topic optional" value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })} />
        <input placeholder="Difficulty optional" value={form.difficulty} onChange={(e) => setForm({ ...form, difficulty: e.target.value })} />
        <input placeholder="Notes optional" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        <button>Add Problems</button>
      </form>

      <div className="list">
        {problems.map((p) => (
          <div className="card row" key={p._id}>
            <div>
              <h3>{p.count} problems</h3>
              <p>{p.problemName || "No problem name"}</p>
              <small>{formatDate(p.date)} {p.platform && `| ${p.platform}`} {p.topic && `| ${p.topic}`} {p.difficulty && `| ${p.difficulty}`}</small>
            </div>
            <button className="danger" onClick={() => deleteProblem(p._id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Problems;
