import { timeAgo, getDomain, sanitizeHtml, plural } from './helpers';
import { toStory } from '../api/hnApi';

describe('sanitizeHtml', () => {
  it('removes scripts and event handlers from user HTML', () => {
    const dirty = '<p>Hello</p><script>alert(1)</script><img src=x onerror="alert(2)">';
    const clean = sanitizeHtml(dirty);
    expect(clean).toBe('<p>Hello</p>');
  });

  it('keeps links but drops javascript: URLs', () => {
    expect(sanitizeHtml('<a href="https://example.com">ok</a>')).toBe('<a href="https://example.com">ok</a>');
    expect(sanitizeHtml('<a href="javascript:alert(1)">bad</a>')).toBe('<a>bad</a>');
  });
});

describe('getDomain', () => {
  it('returns the hostname without www', () => {
    expect(getDomain('https://www.example.com/page?x=1')).toBe('example.com');
  });

  it('returns null for missing or invalid URLs', () => {
    expect(getDomain(null)).toBeNull();
    expect(getDomain('not a url')).toBeNull();
  });
});

describe('timeAgo and plural', () => {
  it('formats recent times', () => {
    const now = Date.now() / 1000;
    expect(timeAgo(now - 30)).toBe('just now');
    expect(timeAgo(now - 5 * 60)).toBe('5 min ago');
    expect(timeAgo(now - 3 * 3600)).toBe('3 h ago');
    expect(timeAgo(now - 2 * 86400)).toBe('2 d ago');
  });

  it('adds an s only when needed', () => {
    expect(plural(1, 'comment')).toBe('1 comment');
    expect(plural(0, 'comment')).toBe('0 comments');
  });
});

describe('toStory', () => {
  it('maps an Algolia search hit to the app story shape', () => {
    const hit = { objectID: '42', title: 'Hello', url: null, author: 'pg', points: null, num_comments: 3, created_at_i: 100, story_text: 'Text' };
    expect(toStory(hit)).toEqual({ id: '42', title: 'Hello', url: null, author: 'pg', points: 0, numComments: 3, createdAt: 100, text: 'Text' });
  });
});
