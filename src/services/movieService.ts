import { MovieDetails, OMDBSearchResponse } from '@/types/movie';
import { omdbRequest } from '@/lib/apiClient';

export async function searchMovies(query: string, page = 1): Promise<OMDBSearchResponse> {
  return omdbRequest<OMDBSearchResponse>('', { 
    s: query, 
    page: page.toString(), 
    type: 'movie' 
  });
}

export async function getMovieDetails(imdbId: string): Promise<MovieDetails> {
  return omdbRequest<MovieDetails>('', { 
    i: imdbId, 
    plot: 'full' 
  });
}