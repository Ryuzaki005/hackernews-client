import React, { useState } from "react";
import { timeAgo, sanitizeHtml, plural } from "../../utils/helpers";
import "./Comment.css";

// Renders one comment and, recursively, its replies
const Comment = ({ comment, depth = 0 }) => {
  const [collapsed, setCollapsed] = useState(false);
  const { author, text, createdAt, replies } = comment;

  return (
    <div className="comment" style={{ marginLeft: depth > 0 ? 16 : 0 }}>
      <div className="comment-header">
        <span className="comment-author">{author}</span>
        <span className="comment-time">{timeAgo(createdAt)}</span>
        <button
          type="button"
          className="comment-toggle"
          onClick={() => setCollapsed(!collapsed)}
          aria-expanded={!collapsed}
        >
          {collapsed ? `[+] show${replies.length ? ` (${plural(replies.length, "reply")})` : ""}` : "[–] hide"}
        </button>
      </div>
      {!collapsed && (
        <>
          {/* HN comments are HTML written by users: sanitized against XSS before rendering */}
          <div className="comment-body" dangerouslySetInnerHTML={{ __html: sanitizeHtml(text) }} />
          {replies.length > 0 && (
            <div className="comment-replies">
              {replies.map((reply) => (
                <Comment key={reply.id} comment={reply} depth={depth + 1} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Comment;
