import React, { createContext, useState, useEffect } from "react";

export const JobContext = createContext();

export function JobProvider({ children }) {


    const [jobs, setJobs] = useState(() => {
        try {
            const saved = localStorage.getItem("jobs");
            return saved ? JSON.parse(saved) : [];
        } catch (error) {
            console.error("Error parsing jobs from localStorage", error);
            return [];
        }
    });



    useEffect(() => {
        localStorage.setItem("jobs", JSON.stringify(jobs))
    }, [jobs]);








    // دوال لإدارة الوظائف
    // const addJob = (job) => {
    //     setJobs([...jobs, { id: Date.now(), ...job }]);
    // };


    const addjob = (job) => {
        setJobs((prev) => {
            return [...prev, { id: Date.now().toString() + Math.random().toString().slice(2), ...job }]
        })
    }


    const delete1 = (id) => {
        setJobs(jobs.filter((e) => e.id !== id))
    }

    const update = (id, update) => {
        setJobs(jobs.map((job) => job.id === id ? { ...job, ...update } : job))
    }



    return (
        <JobContext.Provider value={{ addjob, jobs, delete1, update }}>
            {children}
        </JobContext.Provider>
    );
}
