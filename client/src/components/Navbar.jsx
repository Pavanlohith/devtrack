import { NavLink } from "react-router-dom";

function Navbar() {
  const links = [
    ["/", "Dashboard"],
    ["/tasks", "Tasks"],
    ["/problems", "Problems"],
    ["/jobs", "Jobs"],
    ["/analytics", "Analytics"]
  ];

  return (
    <nav className="navbar">
      <h2>DevTrack</h2>
      <div>
        {links.map(([path, name]) => (
          <NavLink key={path} to={path} className={({ isActive }) => isActive ? "active" : ""}>
            {name}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;
