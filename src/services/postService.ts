import { internalRequest } from '@/lib/apiClient';
import { PostsApiResponse } from '@/types/post';

export async function getPosts(): Promise<PostsApiResponse> {
  return internalRequest<PostsApiResponse>('/posts');
}