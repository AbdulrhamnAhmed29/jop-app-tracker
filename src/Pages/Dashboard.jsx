import React, { useContext } from "react";
import { JobContext } from "../context/JobContext";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
    const { jobs } = useContext(JobContext);
    const navigate = useNavigate();

    return (
        <div className="">
            <div className="text-center w-full italic">
                <h2 className="text-4xl font-bold mb-6 text-stone-900 ">Dashboard</h2>
            </div>
            {jobs.length === 0 ? (
                <div className="text-center w-full bg-stone-900 text-2xl p-8 rounded-lg">
                    <p className="text-white">No jobs added yet.</p>

                </div>) : (
                <div className=" flex flex-row justify-center items-center ">
                    <table className="min-w-full border border-gray-200 shadow-md rounded-lg overflow-hidden ">
                        <thead className="bg-stone-900 text-amber-100">
                            <tr>
                                <th className="px-4 py-2 text-left">Title</th>
                                <th className="px-4 py-2 text-left">Company</th>
                                <th className="px-4 py-2 text-left">Status</th>
                                <th className="px-4 py-2 text-left">Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {jobs.map((job) => (
                                <tr
                                    key={job.id}
                                    className="border-t hover:bg-gray-50 cursor-pointer"
                                    onClick={() => navigate(`/job/${job.id}`)}
                                >
                                    <td className="px-4 py-2">{job.title}</td>
                                    <td className="px-4 py-2">{job.company}</td>
                                    <td className="px-4 py-2">{job.status}</td>
                                    <td className="px-4 py-2">{job.date || "—"}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
