import { useState, useContext } from 'react';
import axios from 'axios';
import { CourseContext } from '../context/CourseContext';
import { Search, Loader2, Heart, ExternalLink } from 'lucide-react';

const Home = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const { addFavorite } = useContext(CourseContext);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query) return;
    setLoading(true);
    try {
      const res = await axios.get(`https://openlibrary.org/search.json?q=${query}&limit=12`);
      setResults(res.data.docs);
    } catch (err) {
      alert("Error fetching data");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 dark:bg-gray-900 min-h-screen">
      <form onSubmit={handleSearch} className="max-w-xl mx-auto flex gap-2 mb-10">
        <input 
          className="flex-1 p-3 border rounded-xl dark:bg-gray-800 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="Search subjects (e.g. React, Physics)..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="bg-indigo-600 text-white px-6 rounded-xl hover:bg-indigo-700 transition">
          {loading ? <Loader2 className="animate-spin" /> : <Search />}
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {results.map((book) => (
          <div key={book.key} className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border dark:border-gray-700 flex flex-col justify-between">
            <div>
              <h3 className="font-bold dark:text-white line-clamp-2 mb-1">{book.title}</h3>
              <p className="text-gray-500 text-sm mb-4">Author: {book.author_name?.[0] || "N/A"}</p>
            </div>

            <div className="space-y-2 mt-auto">
              <a 
                href={`https://openlibrary.org${book.key}`} 
                target="_blank" 
                rel="noreferrer"
                className="w-full py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-white rounded-lg flex justify-center items-center gap-2 text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition"
              >
                <ExternalLink size={16} /> View & Read
              </a>

              <button 
                onClick={() => addFavorite(book)}
                className="w-full py-2 bg-indigo-600 text-white rounded-lg flex justify-center gap-2 text-sm font-medium hover:bg-indigo-700 transition"
              >
                <Heart size={16} /> Save to Favorites
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;