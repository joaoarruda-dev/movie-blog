export function createApiClient(baseUrl: string, apiKey?: string) {
  return async function request<T>(endpoint: string, params: Record<string, string> = {}): Promise<T> {
    if (apiKey) {
      params.apikey = apiKey;
    }

    const queryString = new URLSearchParams(params).toString();
    const url = endpoint
      ? `${baseUrl}/${endpoint.replace(/^\//, '')}${queryString ? `?${queryString}` : ''}`
      : `${baseUrl}${queryString ? `/?${queryString}` : ''}`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Erro ao carregar posts: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (data.Response === "False") {
      throw new Error(data.Error || 'Request failed');
    }
    
    return data;
  };
}

export const omdbRequest = createApiClient(
  'https://www.omdbapi.com',
  process.env.NEXT_PUBLIC_OMDB_API_KEY
);

export const internalRequest = createApiClient('/api');
