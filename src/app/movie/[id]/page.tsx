import { MovieDetailsContainer } from "@/containers/MovieDetails/container";

interface MoviePageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function MoviePage({ params }: MoviePageProps) {
  const { id } = await params;
  return <MovieDetailsContainer movieId={id} />;
}
