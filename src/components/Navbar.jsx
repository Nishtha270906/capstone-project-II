import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CourseContext } from '../context/CourseContext';
import { Sun, Moon, BookOpen } from 'lucide-react';

const Navbar = () => {
  const { darkMode, toggleDarkMode, favorites } = useContext(CourseContext);

  return (
    <nav className="p-4 bg-white dark:bg-gray-800 shadow-md flex justify-between items-center sticky top-0 z-50">
      <Link to="/" className="flex items-center gap-2 text-xl font-bold text-indigo-600 dark:text-indigo-400">
        <BookOpen />
        <span>EduTrack</span>
      </Link>
      <div className="flex items-center gap-6">
        <Link to="/" className="dark:text-white hover:text-indigo-500">Home</Link>
        <Link to="/favorites" className="dark:text-white hover:text-indigo-500">
          Favorites ({favorites.length})
        </Link>
        <button onClick={toggleDarkMode} className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 dark:text-yellow-400">
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;