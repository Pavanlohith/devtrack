function StatCard({ title, value }) {
  return (
    <div className="card stat-card">
      <p>{title}</p>
      <h1>{value}</h1>
    </div>
  );
}

export default StatCard;
