import React, { useContext } from "react";
import { JobContext } from "../context/JobContext";
import { useParams, useNavigate } from "react-router-dom";

export default function JobDetails() {
    const { jobs,  delete1 } = useContext(JobContext);
    const { id } = useParams();
    const navigate = useNavigate();

    const job = jobs.find((j) => j.id === id);

    if (!job) {
        return (
            <div className="p-6">
                <h1 className="text-xl font-bold">Job not found</h1>
                <button
                    onClick={() => navigate("/")}
                    className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg"
                >
                    Back to Dashboard
                </button>
            </div>
        );
    }

    return (
        <div className="p-6 border rounded-md shadow-lg">
            <h1 className="text-3xl font-bold text-center text-stone-900 italic mb-10">Job Details</h1>
            <p><strong>Position:</strong> {job.title}</p>
            <p><strong>Company:</strong> {job.company}</p>
            <p><strong>Status:</strong> {job.status}</p>
            <p><strong>Date:</strong> {job.date || "—"}</p>
            <h3 className="mt-4">
                <span className="font-bold">Description:</span> Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </h3>

            <div className="flex gap-4 mt-6">
               
                <button
                    onClick={() => navigate("/")}
                    className="bg-stone-900 hover:bg-stone-800 text-white px-4 py-2 rounded-lg"
                >
                    Back
                </button>   




<button
  onClick={() => navigate(`/edit/${job.id}`)}
  className="bg-stone-900 hover:bg-stone-800 text-white px-4 py-2 rounded-lg"
>
  Edit
</button>





                

                <button
                    onClick={() => {
                        delete1(job.id);
                        navigate("/");
                    }}
                    className="bg-stone-900 hover:bg-stone-800 text-white px-4 py-2 rounded-lg"
                >
                    Delete
                </button>
            </div>
        </div>
    );
}
