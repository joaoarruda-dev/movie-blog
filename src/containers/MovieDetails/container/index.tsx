"use client";
import { useState, useEffect } from "react";
import { Movie } from "@/types/movie";
import { MovieDetailsPresentation } from "../presentation";
import { getMovieDetails, searchMovies } from "@/services/movieService";
import { formatMovieTitle } from "@/utils/formatters";

interface MovieDetailsContainerProps {
  movieId: string;
}

export const MovieDetailsContainer = ({
  movieId,
}: MovieDetailsContainerProps) => {
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadMovieData = async () => {
      try {
        setLoading(true);
        setError(null);

        const movieTitle = formatMovieTitle(movieId);

        const searchedMovie = await searchMovies(movieTitle);

        if (!searchedMovie.Search || searchedMovie.Search.length === 0) {
          throw new Error(`Filme "${movieTitle}" não encontrado`);
        }

        const result = await getMovieDetails(searchedMovie.Search[0].imdbID);
        setMovie(result);
      } catch (error) {
        const errorMessage =
          error instanceof Error
            ? error.message
            : "Erro ao carregar os detalhes do filme";
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    loadMovieData();
  }, [movieId]);

  const handleRefetch = async () => {
    try {
      setMovie(null);
      setError(null);
      setLoading(true);

      const movieTitle = formatMovieTitle(movieId);
      const searchedMovie = await searchMovies(movieTitle);

      if (!searchedMovie.Search || searchedMovie.Search.length === 0) {
        throw new Error(`Filme "${movieTitle}" não encontrado`);
      }

      const result = await getMovieDetails(searchedMovie.Search[0].imdbID);
      setMovie(result);
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Erro ao carregar os detalhes do filme";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <MovieDetailsPresentation
      movie={movie}
      loading={loading}
      error={error}
      refetch={handleRefetch}
    />
  );
};
