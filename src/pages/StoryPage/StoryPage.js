import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchStoryAsync } from "../../store/storySlice";
import { timeAgo, getDomain, sanitizeHtml, plural } from "../../utils/helpers";
import CommentSection from "../../components/CommentSection/CommentSection";
import { SkeletonCard } from "../../components/Skeleton/Skeleton";
import "./StoryPage.css";

const StoryPage = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { story, comments, status, error } = useSelector((store) => store.story);

  useEffect(() => {
    dispatch(fetchStoryAsync(id));
  }, [dispatch, id]);

  if (status === "loading" || status === "idle") {
    return (
      <div className="story-page" aria-busy="true">
        <p className="story-loading">Loading the discussion… large threads can take up to 20 seconds.</p>
        <SkeletonCard />
      </div>
    );
  }

  if (status === "failed" || !story) {
    return (
      <div className="story-page">
        <div className="story-error" role="alert">
          Could not load this story ({error || "not found"}). <Link to="/">Back to the front page</Link>
        </div>
      </div>
    );
  }

  const domain = getDomain(story.url);

  return (
    <div className="story-page">
      <Link to="/" className="back-link">← Back</Link>
      <article className="story-detail">
        <h1 className="story-detail-title">
          {story.url ? (
            <a href={story.url} target="_blank" rel="noopener noreferrer">
              {story.title}
            </a>
          ) : (
            story.title
          )}
        </h1>
        {domain && (
          <a className="story-detail-link" href={story.url} target="_blank" rel="noopener noreferrer">
            Read on {domain} ↗
          </a>
        )}
        <div className="story-detail-meta">
          <span>▲ {plural(story.points, "point")}</span>
          <span>by {story.author}</span>
          <span>{timeAgo(story.createdAt)}</span>
          <span>{plural(story.numComments, "comment")}</span>
        </div>
        {story.text && (
          <div className="story-detail-text" dangerouslySetInnerHTML={{ __html: sanitizeHtml(story.text) }} />
        )}
      </article>

      <CommentSection comments={comments} count={story.numComments} />
    </div>
  );
};

export default StoryPage;
