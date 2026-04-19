import { useDispatch, useSelector } from "react-redux";
import JobCard from "./job-card";
import { AppDispatch, RootState } from "../redux/store/store";
import { IJob } from "./types";
import { useEffect, useState } from "react";
import { fetchJobsWithCaching } from "../redux/reducers/job-slice";

const rowsPerPage = 10;
const JobList = () => {
  const { jobs, loading , error} = useSelector((state: RootState) => state.jobs);
  const totalPages = Math.ceil(jobs.length / rowsPerPage);  
  const [page, setPage]=useState<number>(1);
  
  const paginatedJobs = jobs.slice((page - 1) * rowsPerPage, page * rowsPerPage);
  
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(fetchJobsWithCaching());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      {paginatedJobs.map((job:IJob) => (
        <JobCard key={job.id} job={job} />
      ))}

      <button
        onClick={() => setPage((p) => Math.max(p - 1, 1))}
        disabled={page === 1}
      >
        Prev
      </button>
      <span>
        {" "}
        {page} / {totalPages}{" "}
      </span>
      <button
        onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
        disabled={page === totalPages}
      >
        Next
      </button>
    </div>
  );
};

export default JobList;
