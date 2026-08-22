import { useEffect, useState } from "react";

import SearchBar from "../../components/jobsPage/SearchBar/SearchBar";
import Filter from "../../components/jobsPage/Filter/Filter";
import JobCard from "../../components/jobsPage/JobCard/JobCard";

import API from "../../api/api";

const Jobs = () => {
    const [jobs, setJobs] = useState([]);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const response = await API.get("/jobs");

                console.log(response.data);

                setJobs(response.data);
            } catch (error) {
                console.error("Error fetching jobs:", error);
            }
        };

        fetchJobs();
    }, []);

    const filteredJobs = jobs.filter((job) => {
        return (
            job.title.toLowerCase().includes(search.toLowerCase()) &&
            (filter === "All" || job.type === filter)
        );
    });

    return (
        <>
            <SearchBar
                search={search}
                setSearch={setSearch}
            />

            <Filter
                filter={filter}
                setFilter={setFilter}
            />

            <JobCard jobs={filteredJobs} />
        </>
    );
};

export default Jobs;