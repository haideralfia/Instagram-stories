import AddIcon from '@mui/icons-material/Add';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';

const Header = () => {
  return (
    <div>
      <div
        className="flex flex-row shadow-sm  bg-white sticky top-0 justify-around items-center
      p-2 m-2"
      >
        <AddIcon />
        <p className="text-black">Instagram</p>
        <FavoriteBorderIcon />
      </div>
    </div>
  );
};

export default Header;
