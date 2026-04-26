import { createContext, useState } from 'react';

export const CourseContext = createContext();

export const CourseProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  const addFavorite = (item) => {
    if (!favorites.find(f => f.key === item.key)) {
      setFavorites([...favorites, item]);
    }
  };

  const removeFavorite = (id) => {
    setFavorites(favorites.filter(f => f.key !== id));
  };

  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <CourseContext.Provider value={{ favorites, addFavorite, removeFavorite, darkMode, toggleDarkMode }}>
      <div className={darkMode ? 'dark' : ''}>
        {children}
      </div>
    </CourseContext.Provider>
  );
};