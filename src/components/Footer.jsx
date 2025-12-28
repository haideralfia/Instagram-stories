import HomeFilledIcon from '@mui/icons-material/HomeFilled';
import SlideshowIcon from '@mui/icons-material/Slideshow';
import SendIcon from '@mui/icons-material/Send';
import SearchIcon from '@mui/icons-material/Search';
import CircleIcon from '@mui/icons-material/Circle';
const Footer = () => {
  return (
    <div
      className="flex flex-row  bg-white sticky bottom-0 justify-around items-center
      p-2 m-2"
    >
      <HomeFilledIcon />
      <SlideshowIcon />
      <SendIcon />
      <SearchIcon />
      <CircleIcon />
    </div>
  );
};

export default Footer;
