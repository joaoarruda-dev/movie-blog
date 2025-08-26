import { renderHook, waitFor, act } from '@testing-library/react';
import { usePosts } from './usePosts';

global.fetch = jest.fn();

const mockFetch = fetch as jest.MockedFunction<typeof fetch>;

describe('usePosts', () => {
  beforeEach(() => {
    mockFetch.mockClear();
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  it('should return loading true initially', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ posts: [] }),
    } as Response);

    const { result } = renderHook(() => usePosts());
    
    expect(result.current.loading).toBe(true);
    expect(result.current.posts).toEqual([]);
    expect(result.current.error).toBe(null);

    await waitFor(async () => {
      expect(result.current.loading).toBe(false);
    });
  });

  it('should fetch posts successfully', async () => {
    const mockPosts = [
      {
        id: '1',
        title: 'Pulp Fiction',
        content: 'Test content',
        slug: 'pulp-fiction',
        createdAt: '2024-03-15T10:00:00Z',
        updatedAt: '2024-03-15T10:00:00Z'
      }
    ];

    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ posts: mockPosts }),
    } as Response);

    const { result } = renderHook(() => usePosts());

    await waitFor(async () => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.posts).toEqual(mockPosts);
    expect(result.current.error).toBe(null);
    expect(mockFetch).toHaveBeenCalledWith('/api/posts');
  });

   it('should fetch posts successfully but without posts', async () => {
    const mockPosts = null;

    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ posts: mockPosts }),
    } as Response);

    const { result } = renderHook(() => usePosts());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.posts).toEqual([]);
    expect(result.current.error).toBe(null);
    expect(mockFetch).toHaveBeenCalledWith('/api/posts');
  });

  it('should handle API error responses', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
    } as Response);

    const { result } = renderHook(() => usePosts());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.posts).toEqual([]);
    expect(result.current.error).toBe('Erro ao carregar posts: 500');
  });

  it('should handle network errors', async () => {
    mockFetch.mockRejectedValueOnce(new Error('Network error'));

    const { result } = renderHook(() => usePosts());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.posts).toEqual([]);
    expect(result.current.error).toBe('Network error');
  });

  it('should handle unknown errors', async () => {
    mockFetch.mockRejectedValueOnce('String error');

    const { result } = renderHook(() => usePosts());

    await waitFor(async () => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.posts).toEqual([]);
    expect(result.current.error).toBe('Erro desconhecido ao carregar posts');
  });


   it('should handle unknown errors with object error', async () => {
    mockFetch.mockRejectedValueOnce(new Error('error object'));

    const { result } = renderHook(() => usePosts());

    await waitFor(async () => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.posts).toEqual([]);
    expect(result.current.error).toBe('error object');
  });


  it('should refetch posts when refetch is called', async () => {
    const mockPosts = [
      {
        id: '1',
        title: 'Test Post',
        content: 'Test content',
        slug: 'test-post',
        createdAt: '2024-03-15T10:00:00Z',
        updatedAt: '2024-03-15T10:00:00Z'
      }
    ];

    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => ({ posts: mockPosts }),
    } as Response);

    const { result } = renderHook(() => usePosts());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(mockFetch).toHaveBeenCalledTimes(1);

    await act(async () => {
      result.current.refetch();
    });

    await waitFor(() => {
      expect(mockFetch).toHaveBeenCalledTimes(2);
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.posts).toEqual(mockPosts);
  });


  it('should clear error when refetching successfully', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
    } as Response);

    const { result } = renderHook(() => usePosts());

    await waitFor(async () => {
      expect(result.current.error).toBe('Erro ao carregar posts: 500');
      expect(result.current.loading).toBe(false);
    });

    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ posts: [] }),
    } as Response);

    await act(async () => {
      result.current.refetch();
    });

    await waitFor(async () => {
      expect(result.current.error).toBe(null);
      expect(result.current.loading).toBe(false);
    });
  });
});
