import { Loading } from "@/components/Loading";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";
import { Post } from "@/types/post";

interface HomePresentationProps {
  posts: Post[];
  loading: boolean;
  error?: string | null;
  refetch?: () => void;
}

export function HomePresentation({
  posts,
  loading,
  error,
  refetch,
}: HomePresentationProps) {
  if (loading) {
    return (
      <Loading
        title="Carregando posts..."
        subtitle="Buscando posts sobre filmes"
      />
    );
  }

  if (error) {
    return (
      <div className="text-red-500 text-center py-4" data-testid="error-state">
        <p>{error}</p>
        <button
          onClick={refetch}
          className="mt-2 text-blue-600 hover:underline"
          data-testid="refetch-btn"
        >
          Tentar novamente
        </button>
      </div>
    );
  }

  return (
    <section className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-8 text-center">
        Posts sobre Filmes
      </h2>

      <div
        aria-label="Lista de posts sobre filmes"
        className="flex flex-col items-center gap-6"
      >
        {posts.map((post, index) => (
          <article
            key={index}
            className="w-full max-w-2xl bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-2"
            aria-labelledby={`post-title-${index}`}
          >
            <div className="p-6">
              <header className="mb-4">
                <h3
                  id={`post-title-${index}`}
                  className="text-xl font-semibold mb-3"
                >
                  {post.title}
                </h3>
              </header>
              <div className="mb-4">
                <p className="text-gray-600 leading-relaxed">{post.content}</p>
              </div>
              <footer className="flex justify-center sm:justify-end">
                <a
                  href={`/movie/${post.slug
                    .replace(/\s+/g, "-")
                    .toLowerCase()}`}
                  className="w-full sm:w-auto inline-block text-center bg-blue-600 px-4 py-2 rounded-md text-white hover:bg-blue-700 focus:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors font-medium"
                  aria-label={`Ler mais sobre ${post.title}`}
                >
                  Ver mais sobre o filme
                </a>
              </footer>
            </div>
          </article>
        ))}
      </div>

      <ScrollToTopButton />
    </section>
  );
}
