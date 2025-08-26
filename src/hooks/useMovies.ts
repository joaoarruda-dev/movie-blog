"use client";
import { OMDBSearchResponse } from "@/types/movie";
import { searchMovies } from "@/services/movieService";

export function useMovies() {
  const fetchMovies = async (movieName: string, page = 1) => {
    try {
      const response: OMDBSearchResponse = await searchMovies(movieName, page);
      return response;
    } catch (error) {
      return {
        error: (error as Error).message,
      };
    }
  };

  const refresh = (movieName: string) => {
    fetchMovies(movieName, 1);
  };

  return {
    fetchMovies,
    refresh,
  };
}
