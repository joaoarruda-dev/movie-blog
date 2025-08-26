import { MovieDetails } from "@/types/movie";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";
import Link from "next/link";
import Image from "next/image";
import { formatCurrency, formatVotes, formatDate } from "@/utils/formatters";
import { Loading } from "@/components/Loading";

interface MovieDetailsPresentationProps {
  movie: MovieDetails | null;
  loading: boolean;
  error?: string | null;
  refetch?: () => void;
}

export function MovieDetailsPresentation({
  movie,
  loading,
  error,
  refetch,
}: MovieDetailsPresentationProps) {
  if (loading) {
    return (
      <Loading title="Carregando filme..." subtitle="Buscando informações detalhadas do filme" />
    );
  }

  if (error || !movie) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 flex flex-col justify-center items-center px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="mb-6">
            <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
              <svg 
                className="w-8 h-8 text-red-600" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.966-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" 
                />
              </svg>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Ops! Algo deu errado
          </h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            {error}
          </p>

          <div className="space-y-3">
            <button
              onClick={refetch}
              className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium rounded-lg hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transform transition-all duration-200 hover:scale-105 shadow-lg"
            >
              <svg 
                className="w-5 h-5 inline mr-2" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" 
                />
              </svg>
              Tentar novamente
            </button>
            
            <Link
              href="/"
              className="w-full inline-block px-6 py-3 text-gray-700 bg-gray-100 font-medium rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-all duration-200"
            >
              <svg 
                className="w-5 h-5 inline mr-2" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" 
                />
              </svg>
              Voltar ao início
            </Link>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-500">
              💡 Dica: Verifique sua conexão com a internet ou tente pesquisar por outro filme
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <Link
            href="/"
            className="inline-flex items-center px-4 py-2 text-blue-600 hover:text-blue-800 font-medium transition-colors"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Voltar
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/3 lg:w-1/4">
              <div className="relative h-96 md:h-full">
                <Image
                  src={
                    movie.Poster !== "N/A"
                      ? movie.Poster
                      : "/placeholder-movie.svg"
                  }
                  alt={`Poster do filme ${movie.Title}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 33vw, 25vw"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "/placeholder-movie.svg";
                  }}
                />
              </div>
            </div>

            <div className="md:w-2/3 lg:w-3/4 p-6 md:p-8">
              <header className="mb-6">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  {movie.Title}
                </h1>
                <div className="flex flex-wrap items-center gap-4 text-gray-600">
                  <span className="flex items-center">
                    <svg
                      className="w-4 h-4 mr-1"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {movie.Year}
                  </span>
                  <span>{movie.Runtime}</span>
                  <span className="px-2 py-1 bg-gray-200 rounded text-sm font-medium">
                    {movie.Rated}
                  </span>
                </div>
              </header>

              <div className="mb-6">
                <div className="flex flex-wrap gap-2">
                  {movie.Genre.split(", ").map((genre, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
              </div>

              <section className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-3">
                  Sinopse
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  {movie.Plot !== "N/A"
                    ? movie.Plot
                    : "Sinopse não disponível."}
                </p>
              </section>

              <section className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-3">
                  Informações
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-medium text-gray-900">Diretor</h3>
                    <p className="text-gray-700">
                      {movie.Director !== "N/A"
                        ? movie.Director
                        : "Não informado"}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Roteirista</h3>
                    <p className="text-gray-700">
                      {movie.Writer !== "N/A" ? movie.Writer : "Não informado"}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Elenco</h3>
                    <p className="text-gray-700">
                      {movie.Actors !== "N/A" ? movie.Actors : "Não informado"}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Lançamento</h3>
                    <p className="text-gray-700">
                      {movie.Released !== "N/A"
                        ? formatDate(movie.Released)
                        : "Não informado"}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">País</h3>
                    <p className="text-gray-700">
                      {movie.Country !== "N/A"
                        ? movie.Country
                        : "Não informado"}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Idioma</h3>
                    <p className="text-gray-700">
                      {movie.Language !== "N/A"
                        ? movie.Language
                        : "Não informado"}
                    </p>
                  </div>
                </div>
              </section>

              {movie.Ratings && movie.Ratings.length > 0 && (
                <section className="mb-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">
                    Avaliações
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {movie.Ratings.map((rating, index) => (
                      <div
                        key={index}
                        className="bg-gray-50 p-4 rounded-lg text-center"
                      >
                        <h3 className="font-medium text-gray-900 mb-1">
                          {rating.Source}
                        </h3>
                        <p className="text-lg font-bold text-blue-600">
                          {rating.Value}
                        </p>
                      </div>
                    ))}
                    {movie.imdbRating !== "N/A" && (
                      <div className="bg-gray-50 p-4 rounded-lg text-center">
                        <h3 className="font-medium text-gray-900 mb-1">IMDb</h3>
                        <p className="text-lg font-bold text-blue-600">
                          {movie.imdbRating}/10
                          {movie.imdbVotes !== "N/A" && (
                            <span className="text-sm text-gray-600 ml-1">
                              ({formatVotes(movie.imdbVotes)} votos)
                            </span>
                          )}
                        </p>
                      </div>
                    )}
                  </div>
                </section>
              )}

              {movie.Awards !== "N/A" && (
                <section className="mb-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">
                    Prêmios
                  </h2>
                  <p className="text-gray-700">{movie.Awards}</p>
                </section>
              )}

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-3">
                  Informações Comerciais
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {movie.BoxOffice !== "N/A" && (
                    <div>
                      <h3 className="font-medium text-gray-900">Bilheteria</h3>
                      <p className="text-gray-700">{formatCurrency(movie.BoxOffice)}</p>
                    </div>
                  )}
                  {movie.Production !== "N/A" && (
                    <div>
                      <h3 className="font-medium text-gray-900">Produção</h3>
                      <p className="text-gray-700">{movie.Production}</p>
                    </div>
                  )}
                  {movie.DVD !== "N/A" && (
                    <div>
                      <h3 className="font-medium text-gray-900">
                        Lançamento DVD
                      </h3>
                      <p className="text-gray-700">{formatDate(movie.DVD)}</p>
                    </div>
                  )}
                  {movie.Website !== "N/A" && (
                    <div>
                      <h3 className="font-medium text-gray-900">Website</h3>
                      <a
                        href={movie.Website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 underline"
                      >
                        {movie.Website}
                      </a>
                    </div>
                  )}
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>

      <ScrollToTopButton />
    </div>
  );
}
