import "./Sidebar.css";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <h3>Menu</h3>

      <ul>
        <li><Link to="/">🏠 Home</Link></li>
        <li><Link to="/donors">🩸 Donors</Link></li>
        <li><Link to="/requests">📋 Requests</Link></li>
        <li><Link to="/contact">📞 Contact</Link></li>
      </ul>
    </div>
  );
}

export default Sidebar;