import React from "react";
import "./JobPosting.css";

const JobPostingForm = () => {
  return (
    <div className="job-card">

      <h2>Post a New Job</h2>

      <form>

        <div className="form-group">
          <label>Job Title</label>
          <input type="text" placeholder="Frontend Developer" />
        </div>

        <div className="form-group">
          <label>Company Name</label>
          <input type="text" placeholder="Company Name" />
        </div>

        <div className="form-group">
          <label>Location</label>
          <input type="text" placeholder="Noida" />
        </div>

        <div className="form-group">
          <label>Job Type</label>

          <select>
            <option>Full Time</option>
            <option>Part Time</option>
            <option>Internship</option>
            <option>Remote</option>
          </select>

        </div>

        <div className="form-group">
          <label>Salary</label>
          <input type="text" placeholder="5 LPA - 8 LPA" />
        </div>

        <div className="form-group">
          <label>Description</label>

          <textarea
            rows="5"
            placeholder="Enter Job Description"
          ></textarea>

        </div>

        <button type="submit">
          Post Job
        </button>

      </form>

    </div>
  );
};

export default JobPostingForm;