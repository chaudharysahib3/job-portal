import React from "react";
import Sidebar from "../components/Sidebar/Sidebar";
import RecruiterForm from "../components/RecruiterForm/RecruiterForm";
import JobPostingForm from "../components/JobPostingForm/JobPostingForm";
import "./Admin.css";

const Admin = () => {
  return (
    <div className="admin-container">

      <Sidebar />

      <div className="admin-content">

        <h1>Admin Dashboard</h1>

        <RecruiterForm />

        <JobPostingForm />

      </div>

    </div>
  );
};

export default Admin;