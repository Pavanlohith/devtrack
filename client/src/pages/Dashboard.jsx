import { useEffect, useState } from "react";
import API from "../utils/api.js";
import { today, formatDate, groupByDate } from "../utils/date.js";
import StatCard from "../components/StatCard.jsx";
import ChartBox from "../components/ChartBox.jsx";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [problems, setProblems] = useState([]);
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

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

  const todayDate = today();
  const todayTasks = tasks.filter((t) => formatDate(t.date) === todayDate).length;
  const completedTasks = tasks.filter((t) => t.isCompleted).length;
  const todayProblems = problems
    .filter((p) => formatDate(p.date) === todayDate)
    .reduce((sum, p) => sum + Number(p.count || 0), 0);
  const todayJobs = jobs.filter((j) => formatDate(j.appliedDate) === todayDate).length;

  return (
    <div>
      <h1>Dashboard</h1>
      <div className="grid-4">
        <StatCard title="Today Tasks" value={todayTasks} />
        <StatCard title="Completed Tasks" value={completedTasks} />
        <StatCard title="Problems Today" value={todayProblems} />
        <StatCard title="Jobs Today" value={todayJobs} />
      </div>

      <div className="grid-2">
        <ChartBox title="Problems Solved" data={groupByDate(problems, "date", "count")} />
        <ChartBox title="Jobs Applied" data={groupByDate(jobs, "appliedDate")} />
      </div>
    </div>
  );
}

export default Dashboard;
