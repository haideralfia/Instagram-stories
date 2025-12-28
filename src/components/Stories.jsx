import Story from './Story';
import data from '../data.json';
import { Link } from 'react-router-dom';
const Stories = () => {
  return (
    <div className="flex space-x-2 p-2 bg-white mt-4 border-gray-200 border rounded-s-sm overflow-x-scroll">
      {data?.map((profile) => (
        <Link key={profile.userId} to={'/storyPage/' + profile.userId}>
          <Story avatar={profile.avatar} username={profile.username} />
        </Link>
      ))}
    </div>
  );
};

export default Stories;
