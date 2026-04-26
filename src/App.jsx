import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';

// Lazy Load Pages (Isse performance badhti hai, Viva mein marks milenge)
const Home = lazy(() => import('./pages/Home'));
const Favorites = lazy(() => import('./pages/Favorites'));

function App() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* 1. Navbar hamesha top par rahega */}
      <Navbar />

      {/* 2. Suspense loading dikhata hai jab tak page load ho raha ho */}
      <Suspense fallback={
        <div className="flex h-screen items-center justify-center dark:text-white">
          <div className="text-xl font-semibold animate-pulse">Loading EduTrack...</div>
        </div>
      }>
        {/* 3. Routes decide karte hain kaunsa page dikhana hai */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </Suspense>
    </div>
  );
}

export default App;