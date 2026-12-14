import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import HomePage from './pages/HomePage/HomePage';
import StoryPage from './pages/StoryPage/StoryPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          {/* Feed, search and tabs all live in the URL: /?feed=ask, /?search=react */}
          <Route path="/" element={<HomePage />} />
          <Route path="/item/:id" element={<StoryPage />} />
          <Route path="*" element={<p className="not-found">Page not found.</p>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
