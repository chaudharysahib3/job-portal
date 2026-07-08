import React from "react";
import "./Recruitment.css";

const RecruiterForm = () => {
  return (
    <div className="form-card">

      <h2>Create Recruiter</h2>

      <form>

        <div className="form-group">
          <label>Company Name</label>
          <input type="text" placeholder="Enter company name" />
        </div>

        <div className="form-group">
          <label>Recruiter Name</label>
          <input type="text" placeholder="Enter recruiter name" />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input type="email" placeholder="Enter email" />
        </div>

        <div className="form-group">
          <label>Phone</label>
          <input type="text" placeholder="Enter phone number" />
        </div>

        <div className="form-group">
          <label>Company Website</label>
          <input type="text" placeholder="https://company.com" />
        </div>

        <button>Create Recruiter</button>

      </form>

    </div>
  );
};

export default RecruiterForm;