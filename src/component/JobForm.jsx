// src/components/JobForm.jsx
import React, { useState, useContext, useEffect } from "react";
import { JobContext } from "../context/JobContext";
import { useNavigate, useParams } from "react-router-dom";

export default function JobForm() {
  const { addjob, jobs, update } = useContext(JobContext);
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    company: "",
    status: "Applied",
    date: new Date().toISOString().slice(0, 10),
  });

  const [error, setError] = useState("");


  useEffect(() => {
    if (id) {
      const jobToEdit = jobs.find((j) => j.id === id);
      if (jobToEdit) setForm(jobToEdit);
    }
  }, [id, jobs]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.company.trim()) {
      setError("Please enter job title and company name");
      return;
    }
    setError("");

    if (id) {
     
      update(id, form);
    } else {
     
      addjob({
        title: form.title.trim(),
        company: form.company.trim(),
        status: form.status,
        date: form.date,
      });
    }

    navigate("/"); 
  };

  const handleCancel = () => {
    navigate(-1);
  };

  return (
    <div className="max-w-xl mx-auto bg-white/5 backdrop-blur-sm border border-white/6 rounded-lg p-6 shadow-lg">
      <h2 className="text-2xl font-semibold mb-4 text-black text-center italic">
        {id ? "Edit Job" : "Add Job"}
      </h2>

      {error && (
        <div className="mb-4 text-sm text-black  bg-red-900/20 p-3 rounded">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 ">
        <div>
          <label className="block text-sm text-black mb-1">Job Title</label>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded bg-white/6 border border-white/8 text-black placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            placeholder="e.g. Frontend Developer"
            required
          />
        </div>

        <div>
          <label className="block text-sm text-black mb-1">Company</label>
          <input
            name="company"
            value={form.company}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded bg-white/6 border border-white/8 text-black placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            placeholder="e.g. ABC Tech"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-black mb-1">Status</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded bg-white/6 border border-white/8 text-slate-700 focus:outline-none"
            >
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Offer">Offer</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          <div>
            <label className="block text-sm text-black mb-1">Date</label>
            <input
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded bg-white/6 border border-white/8 text-black focus:outline-none"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 justify-end pt-2">
          <button
            type="button"
            onClick={handleCancel}
            className="px-4 py-2 rounded-md border border-white/8 bg-stone-900 hover:bg-stone-800 text-amber-100"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="px-4 py-2 rounded-md bg-stone-900 hover:bg-stone-800 text-amber-100 font-medium shadow-sm"
          >
            {id ? "Update Job" : "Save Job"}
          </button>
        </div>
      </form>
    </div>
  );
}
