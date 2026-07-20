import { useState } from "react";

import SearchBar from "../../components/jobsPage/SearchBar/SearchBar";
import Filter from "../../components/jobsPage/Filter/Filter";
import JobCard from "../../components/jobsPage/JobCard/JobCard";
import { jobs } from "../../data/jobs";

const Jobs = () => {

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

const filteredJobs = jobs.filter((job) => {
  return (
    job.title.toLowerCase().includes(search.toLowerCase()) &&
    (filter === "All" || job.type === filter)
  );
});

  return (
    <>
      <SearchBar search={search} setSearch={setSearch} />
      <Filter filter={filter} setFilter={setFilter} />
      <JobCard jobs={filteredJobs} />
    </>
  );
};

export default Jobs;