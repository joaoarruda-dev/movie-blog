"use client";

interface LoadingProps {
  title: string;
  subtitle: string;
}

export const Loading = ({title, subtitle}: LoadingProps) => {
  return (
    <div
      className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col justify-center items-center px-4"
      data-testid="loading-spinner"
      role="status"
      aria-label={title}
    >
      <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
        <div className="mb-6">
          <div className="mx-auto w-16 h-16 relative">
            <div className="absolute inset-0 border-4 border-blue-200 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
          </div>
        </div>

        <h2 className="text-xl font-semibold text-gray-900 mb-2">
         {title}
        </h2>
        <p className="text-gray-600">
          {subtitle}
        </p>

        <div className="mt-6 space-y-2">
          <div className="flex items-center justify-center space-x-1">
            <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
            <div
              className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"
              style={{ animationDelay: "0.1s" }}
            ></div>
            <div
              className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"
              style={{ animationDelay: "0.2s" }}
            ></div>
          </div>
        </div>
      </div>
      <span className="sr-only">Carregando...</span>
    </div>
  );
};
