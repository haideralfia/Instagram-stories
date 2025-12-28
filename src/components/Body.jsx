import data from '../data.json';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';

const Body = () => {
  return (
    <div>
      {data?.map((profile) => (
        <ul className="p-10 m-2 flex bg-white " key={profile.userId}>
          <li>
            <img
              className="border h-70 w-70"
              src={profile.avatar}
              alt={profile.username}
            />
            <div className="flex gap-2">
              <FavoriteBorderIcon />
              <p>{profile.username}</p>
            </div>
          </li>
        </ul>
      ))}
    </div>
  );
};

export default Body;
