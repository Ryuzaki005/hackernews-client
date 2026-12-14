import React from 'react';
import Comment from '../Comment/Comment';
import './CommentSection.css';

const CommentSection = ({ comments, count }) => (
  <section className="comments-section" aria-label="Comments">
    <h2 className="comments-title">Comments ({count})</h2>
    {comments.length === 0 ? (
      <div className="no-comments">No comments yet.</div>
    ) : (
      <div className="comments-list">
        {comments.map((comment) => (
          <Comment key={comment.id} comment={comment} />
        ))}
      </div>
    )}
  </section>
);

export default CommentSection;
