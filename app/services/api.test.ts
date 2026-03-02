import { fetchPosts, API_BASE } from './api';

global.fetch = jest.fn();

describe('fetchPosts', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('fetches posts successfully', async () => {
    const mockPosts = [
      { userId: 1, id: 1, title: 'Test', body: 'Body' },
      { userId: 1, id: 2, title: 'Test 2', body: 'Body 2' },
    ];

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockPosts,
    });

    const result = await fetchPosts();

    expect(global.fetch).toHaveBeenCalledWith(`${API_BASE}/posts`);
    expect(result).toEqual(mockPosts);
  });

  it('throws error when response is not ok', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 404,
    });

    await expect(fetchPosts()).rejects.toThrow('Failed to fetch posts');
  });

  it('throws error on network failure', async () => {
    (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

    await expect(fetchPosts()).rejects.toThrow('Network error');
  });
});
