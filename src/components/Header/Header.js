import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { FEEDS } from '../../api/hnApi';
import './Header.css';

const Header = () => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const activeFeed = searchParams.get('search') ? null : searchParams.get('feed') || 'top';

  // The search goes into the URL; the feed reads it from there
  const handleSubmit = (event) => {
    event.preventDefault();
    const term = query.trim();
    if (term) navigate(`/?search=${encodeURIComponent(term)}`);
  };

  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo-container" onClick={() => setQuery('')}>
          <span className="logo-text">
            HN<span className="logo-accent">Reader</span>
          </span>
        </Link>

        <nav className="feed-tabs" aria-label="Feeds">
          {Object.entries(FEEDS).map(([key, { label }]) => (
            <Link
              key={key}
              to={key === 'top' ? '/' : `/?feed=${key}`}
              className={`feed-tab${activeFeed === key ? ' active' : ''}`}
              aria-current={activeFeed === key ? 'page' : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>

        <form onSubmit={handleSubmit} className="search-form" role="search">
          <input
            type="search"
            placeholder="Search Hacker News…"
            aria-label="Search Hacker News"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-button" aria-label="Search">
            Search
          </button>
        </form>
      </div>
    </header>
  );
};

export default Header;
