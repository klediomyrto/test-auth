import {
  sortPostsByTitle,
  filterPostsByUser,
  updatePostBody,
  addTimestampToPosts,
  getRecentPosts,
} from './postUtils';
import { mockPosts } from '../mocks/mockPosts';

describe('postUtils', () => {

  it('sorts posts by title ascending', () => {
    const sorted = sortPostsByTitle(mockPosts, 'asc');
    expect(sorted.map(p => p.title)).toEqual(['apple', 'banana', 'cherry']);
  });

  it('sorts posts by title descending', () => {
    const sorted = sortPostsByTitle(mockPosts, 'desc');
    expect(sorted.map(p => p.title)).toEqual(['cherry', 'banana', 'apple']);
  });

  it('filters posts by user id', () => {
    const userPosts = filterPostsByUser(mockPosts, 1);
    expect(userPosts).toHaveLength(2);
  });

  it('updates post body', () => {
    const newBody = 'Updated body';
    const updated = updatePostBody(mockPosts, 2, newBody);
    expect(updated.find(p => p.id === 2)?.body).toBe(newBody);
  });

  it('adds timestamp to posts', () => {
    const now = new Date('2025-01-01T00:00:00Z');
    const withTs = addTimestampToPosts(mockPosts, now);
    expect(withTs.every(p => p.timestamp === now.toISOString())).toBe(true);
  });

  describe('getRecentPosts', () => {
    beforeAll(() => {
      jest.useFakeTimers();
      jest.setSystemTime(new Date('2025-02-01T00:00:00Z'));
    });

    afterAll(() => {
      jest.useRealTimers();
    });

    it('returns posts within last X days', () => {
      const datedPosts = addTimestampToPosts(mockPosts, new Date('2025-01-30T00:00:00Z'));
      const recent = getRecentPosts(datedPosts, 5);
      expect(recent).toHaveLength(mockPosts.length);
    });

    it('returns empty if older than X days', () => {
      const oldDate = new Date('2024-01-01T00:00:00Z');
      const datedPosts = addTimestampToPosts(mockPosts, oldDate);
      const recent = getRecentPosts(datedPosts, 5);
      expect(recent).toHaveLength(0);
    });
  });

  describe('edge cases', () => {
    it('handles empty array inputs', () => {
      expect(sortPostsByTitle([], 'asc')).toEqual([]);
      expect(filterPostsByUser([], 1)).toEqual([]);
      expect(updatePostBody([], 1, 'test')).toEqual([]);
      expect(addTimestampToPosts([], new Date())).toEqual([]);
      expect(getRecentPosts([], 5)).toEqual([]);
    });

    it('handles non-existent userId', () => {
      const result = filterPostsByUser(mockPosts, 999);
      expect(result).toHaveLength(0);
    });

    it('handles non-existent postId in updatePostBody', () => {
      const result = updatePostBody(mockPosts, 999, 'new body');
      expect(result).toEqual(mockPosts);
    });

    it('handles posts with missing timestamp in getRecentPosts', () => {
      const postsWithoutTimestamp = mockPosts.map(p => ({ ...p }));
      const result = getRecentPosts(postsWithoutTimestamp, 5);
      expect(result).toEqual([]);
    });
  });
});
