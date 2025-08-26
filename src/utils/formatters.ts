export function formatDate(dateString: string): string {
  if (!dateString || dateString === 'N/A') {
    return 'Data não disponível';
  }

  const date = new Date(dateString);
  
  if (isNaN(date.getTime())) {
    return 'Data inválida';
  }
  
  return date.toLocaleDateString('pt-BR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatRating(rating: string): string {
  if (!rating || rating === 'N/A') {
    return '--';
  }
  const numRating = parseFloat(rating);
  return isNaN(numRating) ? '--' : numRating.toFixed(1);
}

export function getImageUrl(path: string): string {
  if (!path || path === 'N/A') return '/placeholder-movie.jpg';
  return path;
}

export function formatRuntime(runtime: string): string {
  if (!runtime || runtime === 'N/A') {
    return 'Duração não disponível';
  }
  
  const match = runtime.match(/(\d+)\s*min/);
  if (!match) return runtime;
  
  const minutes = parseInt(match[1]);
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  
  if (hours === 0) {
    return `${remainingMinutes}min`;
  }
  
  return `${hours}h ${remainingMinutes}min`;
}

export function formatMovieTitle(id: string): string{
    return decodeURIComponent(id) 
      .split("-") 
      .map(word => {
        if (word.length === 0) return word;
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
      })
      .join(" ") 
      .trim();
  };

export function formatNumber(value: string | number): string {
  if (!value || value === 'N/A') return '--';
  
  const numValue = typeof value === 'string' ? parseFloat(value.replace(/[,$]/g, '')) : value;
  
  if (isNaN(numValue)) return '--';
  
  return numValue.toLocaleString('pt-BR');
}

export function formatCurrency(value: string): string {
  if (!value || value === 'N/A') return 'Não informado';
  
  const cleanValue = value.replace(/[$,]/g, '');
  const numValue = parseFloat(cleanValue);
  
  if (isNaN(numValue)) return 'Não informado';
  
  return numValue.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

export function formatVotes(votes: string): string {
  if (!votes || votes === 'N/A') return '--';
  
  const cleanVotes = votes.replace(/,/g, '');
  const numVotes = parseInt(cleanVotes);
  
  if (isNaN(numVotes)) return '--';
  
  return numVotes.toLocaleString('pt-BR');
}
