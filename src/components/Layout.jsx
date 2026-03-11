import { Link, Outlet } from "react-router-dom";

function Layout() {
  return (
    <div>

      <h2>Mini Blog App</h2>

      <Link to="/">Home</Link> | 
      <Link to="/dashboard">Dashboard</Link>

      <Outlet />

    </div>
  );
}

export default Layout;