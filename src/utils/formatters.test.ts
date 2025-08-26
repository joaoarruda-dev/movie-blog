import {
  formatDate,
  formatRating,
  getImageUrl,
  formatRuntime,
  formatNumber,
  formatCurrency,
  formatVotes,
  formatMovieTitle,
} from "./formatters";

describe("formatters", () => {
  describe("formatDate", () => {
    it("should format valid date string correctly", () => {
      const result = formatDate("2023-12-25");
      expect(result).toMatch(/25 de dezembro de 2023|24 de dezembro de 2023/);
    });

    it("should handle invalid date string", () => {
      const result = formatDate("invalid-date");
      expect(result).toBe("Data inválida");
    });

    it("should handle empty string", () => {
      const result = formatDate("");
      expect(result).toBe("Data não disponível");
    });

    it("should handle N/A value", () => {
      const result = formatDate("N/A");
      expect(result).toBe("Data não disponível");
    });
  });

  describe("formatRating", () => {
    it("should format valid rating string", () => {
      expect(formatRating("8.567")).toBe("8.6");
      expect(formatRating("7.1")).toBe("7.1");
      expect(formatRating("10")).toBe("10.0");
    });

    it("should handle N/A rating", () => {
      expect(formatRating("N/A")).toBe("--");
      expect(formatRating("")).toBe("--");
    });

    it("should handle invalid rating", () => {
      expect(formatRating("invalid")).toBe("--");
    });
  });

  describe("getImageUrl", () => {
    it("should return the same URL for OMDB poster", () => {
      const url = "https://m.media-amazon.com/images/test.jpg";
      const result = getImageUrl(url);
      expect(result).toBe(url);
    });

    it("should return placeholder for empty path", () => {
      const result = getImageUrl("");
      expect(result).toBe("/placeholder-movie.jpg");
    });

    it("should return placeholder for N/A path", () => {
      const result = getImageUrl("N/A");
      expect(result).toBe("/placeholder-movie.jpg");
    });
  });

  describe("formatRuntime", () => {
    it("should format runtime from OMDB format", () => {
      expect(formatRuntime("125 min")).toBe("2h 5min");
      expect(formatRuntime("90 min")).toBe("1h 30min");
      expect(formatRuntime("120 min")).toBe("2h 0min");
    });

    it("should format runtime with only minutes", () => {
      expect(formatRuntime("45 min")).toBe("45min");
      expect(formatRuntime("30 min")).toBe("30min");
    });

    it("should handle N/A runtime", () => {
      expect(formatRuntime("N/A")).toBe("Duração não disponível");
      expect(formatRuntime("")).toBe("Duração não disponível");
    });

    it("should handle invalid format", () => {
      expect(formatRuntime("invalid format")).toBe("invalid format");
    });
  });

  describe("formatNumber", () => {
    it("should format numbers to Brazilian locale", () => {
      expect(formatNumber(1234567)).toBe("1.234.567");
      expect(formatNumber("1234567")).toBe("1.234.567");
      expect(formatNumber(1000)).toBe("1.000");
    });

    it("should handle N/A values", () => {
      expect(formatNumber("N/A")).toBe("--");
      expect(formatNumber("")).toBe("--");
    });

    it("should handle invalid numbers", () => {
      expect(formatNumber("invalid")).toBe("--");
    });
  });

  describe("formatCurrency", () => {
    it("should format currency values to Brazilian format", () => {
      const result1 = formatCurrency("$292,587,330");
      const result2 = formatCurrency("$1,000,000");

      expect(result1).toContain("292.587.330");
      expect(result1).toContain("US");
      expect(result2).toContain("1.000.000");
      expect(result2).toContain("US");
    });

    it("should handle N/A values", () => {
      expect(formatCurrency("N/A")).toBe("Não informado");
      expect(formatCurrency("")).toBe("Não informado");
    });

    it("should handle invalid currency", () => {
      expect(formatCurrency("invalid")).toBe("Não informado");
    });
  });

  describe("formatVotes", () => {
    it("should format vote numbers to Brazilian locale", () => {
      expect(formatVotes("2,347,969")).toBe("2.347.969");
      expect(formatVotes("1,000,000")).toBe("1.000.000");
      expect(formatVotes("500")).toBe("500");
    });

    it("should handle N/A values", () => {
      expect(formatVotes("N/A")).toBe("--");
      expect(formatVotes("")).toBe("--");
    });

    it("should handle invalid votes", () => {
      expect(formatVotes("invalid")).toBe("--");
    });

    it("should format a kebab-case movie id to a title case string", () => {
      expect(formatMovieTitle("the-godfather")).toBe("The Godfather");
      expect(formatMovieTitle("star-wars-episode-iv-a-new-hope")).toBe(
        "Star Wars Episode Iv A New Hope"
      );
    });

    it("should handle single word ids", () => {
      expect(formatMovieTitle("inception")).toBe("Inception");
    });

    it("should decode URI components", () => {
      expect(formatMovieTitle("spider-man%3A-no-way-home")).toBe(
        "Spider Man: No Way Home"
      );
      expect(
        formatMovieTitle("harry-potter-and-the-philosopher%27s-stone")
      ).toBe("Harry Potter And The Philosopher's Stone");
    });

    it("should handle empty string", () => {
      expect(formatMovieTitle("")).toBe("");
    });

    it("should handle ids with consecutive dashes", () => {
      expect(formatMovieTitle("the--matrix")).toBe("The  Matrix");
    });

    it("should trim leading and trailing spaces", () => {
      expect(formatMovieTitle("-the-lion-king-")).toBe("The Lion King");
    });
  });
});
