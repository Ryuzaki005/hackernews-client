import React, { useEffect, useRef, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import StoryCard from '../StoryCard/StoryCard';
import { SkeletonCard } from '../Skeleton/Skeleton';
import { fetchStoriesAsync, searchStoriesAsync, loadMoreAsync } from '../../store/postsSlice';
import { FEEDS } from '../../api/hnApi';
import './Feed.css';

const Feed = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('search') || '';
  const feed = FEEDS[searchParams.get('feed')] ? searchParams.get('feed') : 'top';
  const { stories, status, error, loadingMore, afterPage } = useSelector((store) => store.posts);
  const observer = useRef();

  // The URL is the single source of truth: a new search or tab reloads the list
  useEffect(() => {
    dispatch(query ? searchStoriesAsync(query) : fetchStoriesAsync(feed));
  }, [dispatch, query, feed]);

  // Infinite scroll: load the next page when the last story appears
  const lastStoryRef = useCallback(
    (node) => {
      if (status === 'loading' || loadingMore) return;
      if (observer.current) observer.current.disconnect();
      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && afterPage !== null) {
          dispatch(loadMoreAsync({ feed, query, after: afterPage }));
        }
      });
      if (node) observer.current.observe(node);
    },
    [status, loadingMore, afterPage, dispatch, feed, query]
  );

  const heading = query ? `Results for “${query}”` : `${FEEDS[feed].label} stories`;

  if (status === 'loading') {
    return (
      <div className="feed" aria-busy="true">
        {[...Array(5)].map((_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    );
  }

  if (status === 'failed') {
    return (
      <div className="feed-error" role="alert">
        Could not load stories ({error}). Check your connection and try again.
      </div>
    );
  }

  return (
    <div className="feed">
      <h1 className="feed-heading">{heading}</h1>
      {stories.length === 0 ? (
        <div className="feed-empty">No stories found.</div>
      ) : (
        stories.map((story, index) => (
          <div key={story.id} ref={index === stories.length - 1 ? lastStoryRef : undefined}>
            <StoryCard story={story} rank={index + 1} />
          </div>
        ))
      )}
      {loadingMore && <SkeletonCard />}
    </div>
  );
};

export default Feed;
