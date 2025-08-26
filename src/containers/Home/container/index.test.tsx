import { render, screen } from "@testing-library/react";
import { HomeContainer } from "./index";
import { usePosts } from "@/hooks/usePosts";
import { Post } from "@/types/post";

jest.mock("@/hooks/usePosts");

const mockUsePosts = usePosts as jest.MockedFunction<typeof usePosts>;

describe("HomeContainer", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders loading state", () => {
    mockUsePosts.mockReturnValue({
      posts: [],
      loading: true,
      error: null,
      refetch: jest.fn(),
    });

    render(<HomeContainer />);

    expect(screen.getByTestId("loading-spinner")).toBeInTheDocument();
  });

  it("renders error state", () => {
    const mockRefetch = jest.fn();
    mockUsePosts.mockReturnValue({
      posts: [],
      loading: false,
      error: "Failed to fetch posts",
      refetch: mockRefetch,
    });

    render(<HomeContainer />);

    expect(screen.getByTestId("error-state")).toHaveTextContent(
      "Failed to fetch posts"
    );
  });

  it("passes refetch function correctly", () => {
    const mockRefetch = jest.fn();
    mockUsePosts.mockReturnValue({
      posts: [],
      loading: false,
      error: "True",
      refetch: mockRefetch,
    });

    render(<HomeContainer />);

    screen.getByTestId("refetch-btn").click();
    expect(mockRefetch).toHaveBeenCalledTimes(1);
  });
});
