import { useEffect, useState } from "react";
import API from "../utils/api.js";
import { groupByDate } from "../utils/date.js";
import ChartBox from "../components/ChartBox.jsx";

function Analytics() {
  const [tasks, setTasks] = useState([]);
  const [problems, setProblems] = useState([]);
  const [jobs, setJobs] = useState([]);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    const [t, p, j] = await Promise.all([
      API.get("/tasks"),
      API.get("/problems"),
      API.get("/jobs")
    ]);
    setTasks(t.data);
    setProblems(p.data);
    setJobs(j.data);
  };

  const completedTasks = tasks.filter((t) => t.isCompleted);
  const totalProblems = problems.reduce((sum, p) => sum + Number(p.count || 0), 0);

  return (
    <div>
      <h1>Analytics</h1>
      <div className="grid-4">
        <div className="card stat-card"><p>Total Tasks</p><h1>{tasks.length}</h1></div>
        <div className="card stat-card"><p>Completed</p><h1>{completedTasks.length}</h1></div>
        <div className="card stat-card"><p>Total Problems</p><h1>{totalProblems}</h1></div>
        <div className="card stat-card"><p>Total Jobs</p><h1>{jobs.length}</h1></div>
      </div>
      <div className="grid-2">
        <ChartBox title="Tasks Created Per Day" data={groupByDate(tasks, "date")} />
        <ChartBox title="Tasks Completed Per Day" data={groupByDate(completedTasks, "date")} />
        <ChartBox title="Problems Solved Per Day" data={groupByDate(problems, "date", "count")} />
        <ChartBox title="Jobs Applied Per Day" data={groupByDate(jobs, "appliedDate")} />
      </div>
    </div>
  );
}

export default Analytics;
