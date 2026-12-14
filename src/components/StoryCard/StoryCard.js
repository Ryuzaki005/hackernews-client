import React from 'react';
import { Link } from 'react-router-dom';
import { timeAgo, getDomain, plural } from '../../utils/helpers';
import './StoryCard.css';

const StoryCard = ({ story, rank }) => {
  const { id, title, url, author, points, numComments, createdAt } = story;
  const domain = getDomain(url);

  return (
    <article className="story-card">
      <span className="story-rank">{rank}</span>
      <div className="story-body">
        <h2 className="story-title">
          {url ? (
            <a href={url} target="_blank" rel="noopener noreferrer">
              {title}
            </a>
          ) : (
            <Link to={`/item/${id}`}>{title}</Link>
          )}
          {domain && <span className="story-domain">({domain})</span>}
        </h2>
        <div className="story-meta">
          <span>▲ {plural(points, 'point')}</span>
          <span>by {author}</span>
          <span>{timeAgo(createdAt)}</span>
          <Link to={`/item/${id}`} className="story-comments">
            {plural(numComments, 'comment')}
          </Link>
        </div>
      </div>
    </article>
  );
};

export default StoryCard;
