"use client";
import { usePosts } from "@/hooks/usePosts";
import { HomePresentation } from "../presentation";

export function HomeContainer() {
  const { posts, loading, error, refetch } = usePosts();

  return <HomePresentation posts={posts} loading={loading} error={error} refetch={refetch} />;
}
