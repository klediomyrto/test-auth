import { Post } from '../services/api';

/**
 * Sort posts by title alphabetically
 */
export const sortPostsByTitle = (posts: Post[], order: 'asc' | 'desc' = 'asc'): Post[] => {
  return [...posts].sort((a, b) => {
    const comparison = a.title.localeCompare(b.title);
    return order === 'asc' ? comparison : -comparison;
  });
};

/**
 * Filter posts by user id
 */
export const filterPostsByUser = (posts: Post[], userId: number): Post[] => {
  return posts.filter(p => p.userId === userId);
};

/**
 * Update a post's body
 */
export const updatePostBody = (posts: Post[], postId: number, newBody: string): Post[] => {
  return posts.map(p => p.id === postId ? { ...p, body: newBody } : p);
};

/**
 * Add a mock timestamp field
 */
export const addTimestampToPosts = (posts: Post[], date: Date): Post[] => {
  return posts.map(p => ({
    ...p,
    timestamp: date.toISOString(),
  }));
};

/**
 * Get posts created within last X days (based on timestamp)
 */
export const getRecentPosts = (posts: Post[], days: number): Post[] => {
  const now = new Date().getTime();
  const limit = now - days * 24 * 60 * 60 * 1000;

  return posts.filter(p => {
    const time = new Date(p.timestamp!).getTime();
    return time >= limit;
  });
};
