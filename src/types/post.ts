export interface Post {
  id: string;
  title: string;
  content: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
}

export interface PostsApiResponse {
  posts: Post[];
  success: boolean;
  total: number;
}
