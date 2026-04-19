import { useSelector } from "react-redux";
import JobCard from "./job-card";
import { RootState } from "../redux/store/store";
import { IJob } from "./types";

const FavouritesPage = () => {
  const favouriteJobs = useSelector(
    (state: RootState) => state.favourites.favouriteJobs
  );
  const jobs = useSelector((state: RootState) => state.jobs.jobs);

  const favouriteJobsWithDetails =
    favouriteJobs.size > 0
      ? jobs.filter((job: IJob) => favouriteJobs.has(job.id))
      : [];
      
  return (
    <div>
      {favouriteJobs.size === 0 ? (
        <p>No favorites</p>
      ) : (
        [...favouriteJobsWithDetails]
          .map((job) => <JobCard key={job} job={job} />)
      )}
    </div>
  );
};

export default FavouritesPage;
