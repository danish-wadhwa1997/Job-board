import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../redux/store/store";
import { toggleFavourites } from "../redux/reducers/favourite-slice";
import { IJob } from "./types";

interface JobProps {
  job: IJob 
}

const JobCard = ({ job }: JobProps) => {
  const dispatch = useDispatch();
  const isFavourite = useSelector((state: RootState) =>
    state.favourites.favouriteJobs.has(job.id)
  );
  return (
    <div>
      <h3>{job.title}</h3>
      <p>{job.body}</p>
      <button onClick={() => dispatch(toggleFavourites(job.id))}>
        {isFavourite ? "Unfavorite" : "Favorite"}
      </button>
    </div>
  );
};

export default JobCard;
