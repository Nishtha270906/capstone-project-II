import { useContext } from 'react';
import { CourseContext } from '../context/CourseContext';
import { Trash2, BookOpen } from 'lucide-react';

const Favorites = () => {
  const { favorites, removeFavorite } = useContext(CourseContext);

  return (
    <div className="p-6 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-8 flex items-center gap-3">
          <BookOpen className="text-indigo-600" />
          My Saved Resources
        </h2>

        {favorites.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 dark:text-gray-400 text-xl">No resources saved yet. Go back to Home to add some!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {favorites.map((item) => (
              <div key={item.key} className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex justify-between items-center">
                <div>
                  <h3 className="font-bold dark:text-white">{item.title}</h3>
                  <p className="text-sm text-gray-500">{item.author_name?.[0]}</p>
                </div>
                <button 
                  onClick={() => removeFavorite(item.key)}
                  className="text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 p-3 rounded-full transition"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;