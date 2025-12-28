import { useNavigate, useParams } from 'react-router-dom';
import data from '../data.json';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import SendIcon from '@mui/icons-material/Send';
import CircleIcon from '@mui/icons-material/Circle';
import HorizontalRuleIcon from '@mui/icons-material/HorizontalRule';
import { useEffect } from 'react';

const StoryPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const currentIndex = data.findIndex((profile) => profile.userId === id);

  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = currentIndex === data.length - 1 ? 0 : currentIndex + 1;
      navigate(`/storyPage/${data[nextIndex].userId}`);
    }, 5000); // 5 seconds

    return () => clearInterval(interval); // Clean up on unmount or id change
  }, [currentIndex, navigate]);

  const handleClick = (e) => {
    const x = e.clientX;

    if (x < window.innerWidth / 2) {
      if (currentIndex === 0) {
        navigate('/');
      } else {
        const prevIndex = currentIndex - 1;
        navigate(`/storyPage/${data[prevIndex].userId}`);
      }
    } else {
      if (currentIndex === data.length - 1) {
        navigate('/');
      } else {
        const nextIndex = currentIndex + 1;
        navigate(`/storyPage/${data[nextIndex].userId}`);
      }
    }
  };

  const profile = data?.find((profile) => profile.userId === id);

  if (!profile) return <p>Loading...</p>;
  return (
    <>
      <ul className="flex flex-col space-x-2 p-2 relative w-screen h-screen">
        <li>
          <HorizontalRuleIcon className="w-auto" />
          <div className="flex flex-row bg-white justify-start items-center p-2 m-2">
            <CircleIcon />
            <p>{profile.username}</p>
          </div>

          <img
            onClick={(e) => handleClick(e)}
            onContextMenu={(e) => handleClick(e)}
            className="h-full w-full object-cover z-0 top-0"
            src={profile.avatar}
            alt={profile.username}
          />
          <div className="flex flex-row bg-white justify-around items-center p-2 m-2">
            <input
              className="border rounded-3xl p-2"
              type="text"
              placeholder="send message"
            />
            <FavoriteBorderIcon />
            <ChatBubbleOutlineIcon />
            <SendIcon />
          </div>
        </li>
      </ul>
    </>
  );
};

export default StoryPage;
