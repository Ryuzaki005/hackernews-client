import DOMPurify from "dompurify";

// "5 min ago", "3 h ago", "2 d ago"
export const timeAgo = (createdAt) => {
  const diffSeconds = Date.now() / 1000 - createdAt;
  if (diffSeconds < 60) return "just now";
  if (diffSeconds < 3600) return `${Math.floor(diffSeconds / 60)} min ago`;
  if (diffSeconds < 86400) return `${Math.floor(diffSeconds / 3600)} h ago`;
  return `${Math.floor(diffSeconds / 86400)} d ago`;
};

// "https://www.example.com/page" -> "example.com"
export const getDomain = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
};

// Hacker News sends comments as HTML written by users.
// Sanitizing it blocks injected scripts (XSS) before React renders it.
export const sanitizeHtml = (html) =>
  DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ["p", "a", "i", "em", "b", "strong", "code", "pre", "br"],
    ALLOWED_ATTR: ["href", "rel"],
  });

export const plural = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;
