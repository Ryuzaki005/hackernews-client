import axios from "axios";

// Hacker News data through the public Algolia HN Search API.
// It is free, needs no key and allows calls from the browser (CORS).
// Docs: https://hn.algolia.com/api
const hnApi = axios.create({
  baseURL: "https://hn.algolia.com/api/v1",
  timeout: 15000,
});

const PAGE_SIZE = 30;

// Each feed maps to an Algolia query
export const FEEDS = {
  top: { label: "Top", endpoint: "/search", tags: "front_page" },
  new: { label: "New", endpoint: "/search_by_date", tags: "story" },
  ask: { label: "Ask HN", endpoint: "/search_by_date", tags: "ask_hn" },
  show: { label: "Show HN", endpoint: "/search_by_date", tags: "show_hn" },
};

// One shape for the whole app, whatever the endpoint returns
export const toStory = (hit) => ({
  id: String(hit.objectID ?? hit.id),
  title: hit.title,
  url: hit.url || null,
  author: hit.author,
  points: hit.points ?? 0,
  numComments: hit.num_comments ?? 0,
  createdAt: hit.created_at_i,
  text: hit.story_text || hit.text || "",
});

// Algolia pages start at 0; "after" is the next page number, or null at the end
const toPage = (data) => ({
  stories: data.hits.filter((hit) => hit.title).map(toStory),
  after: data.page + 1 < data.nbPages ? data.page + 1 : null,
});

export const fetchStories = async (feed = "top", page = 0) => {
  const { endpoint, tags } = FEEDS[feed] || FEEDS.top;
  const response = await hnApi.get(endpoint, {
    params: { tags, page, hitsPerPage: PAGE_SIZE },
  });
  return toPage(response.data);
};

export const searchStories = async (query, page = 0) => {
  const response = await hnApi.get("/search", {
    params: { query, tags: "story", page, hitsPerPage: PAGE_SIZE },
  });
  return toPage(response.data);
};

// Comments come back as a tree; keep only what the UI needs
const toComment = (item) => ({
  id: String(item.id),
  author: item.author,
  text: item.text || "",
  createdAt: item.created_at_i,
  replies: (item.children || []).filter((child) => child.text).map(toComment),
});

const countComments = (comments) =>
  comments.reduce((total, comment) => total + 1 + countComments(comment.replies), 0);

// A story with all its comments, in one request
export const fetchStoryWithComments = async (id) => {
  // Big threads (1,000+ comments) can take 15–20 s to arrive from Algolia
  const response = await hnApi.get(`/items/${encodeURIComponent(id)}`, { timeout: 45000 });
  const item = response.data;
  const comments = (item.children || []).filter((child) => child.text).map(toComment);
  return {
    story: { ...toStory(item), numComments: countComments(comments) },
    comments,
  };
};
