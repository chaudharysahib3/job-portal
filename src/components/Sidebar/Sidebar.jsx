import React, { useState } from "react";
import {
  FaBars,
  FaTimes,
  FaHome,
  FaBriefcase,
  FaUserTie,
  FaCog,
} from "react-icons/fa";
import "./Sidebar.css";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {!isOpen && (
        <button
          className="menu-btn"
          onClick={() => setIsOpen(true)}
        >
          <FaBars />
        </button>
      )}

      <div className={`sidebar ${isOpen ? "show" : ""}`}>

        <div className="sidebar-header">

          <h2>SCN Jobs</h2>

          <button
            className="close-btn"
            onClick={() => setIsOpen(false)}
          >
            <FaTimes />
          </button>

        </div>

        <ul>

          <li><FaHome /> Dashboard</li>

          <li><FaBriefcase /> Jobs</li>

          <li><FaUserTie /> Recruiters</li>

          <li><FaCog /> Settings</li>

        </ul>

      </div>
    </>
  );
};

export default Sidebar;