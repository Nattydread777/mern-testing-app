// tests/unit/PostList.test.jsx - Unit tests for PostList component

import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import PostList from "../../components/PostList";

describe("PostList Component", () => {
  const mockPosts = [
    {
      _id: "1",
      title: "First Post",
      content: "This is the first post content",
      author: { username: "user1" },
      createdAt: "2024-01-01T00:00:00.000Z",
      views: 10,
      likes: ["user1", "user2"],
    },
    {
      _id: "2",
      title: "Second Post",
      content: "This is the second post content",
      author: { username: "user2" },
      createdAt: "2024-01-02T00:00:00.000Z",
      views: 5,
      likes: ["user1"],
    },
  ];

  it("renders loading state", () => {
    render(<PostList isLoading={true} />);

    expect(screen.getByText(/loading posts.../i)).toBeInTheDocument();
  });

  it("renders no posts message when posts array is empty", () => {
    render(<PostList posts={[]} />);

    expect(screen.getByText(/no posts found/i)).toBeInTheDocument();
  });

  it("renders posts correctly", () => {
    render(<PostList posts={mockPosts} />);

    expect(screen.getByText("First Post")).toBeInTheDocument();
    expect(screen.getByText("Second Post")).toBeInTheDocument();
    expect(
      screen.getByText(/This is the first post content/)
    ).toBeInTheDocument();
  });

  it("displays post author information", () => {
    render(<PostList posts={mockPosts} />);

    expect(screen.getByText(/By user1/)).toBeInTheDocument();
    expect(screen.getByText(/By user2/)).toBeInTheDocument();
  });

  it("displays post stats (views and likes)", () => {
    render(<PostList posts={mockPosts} />);

    expect(screen.getByText(/10 views/)).toBeInTheDocument();
    expect(screen.getByText(/5 views/)).toBeInTheDocument();
    expect(screen.getByText(/2 likes/)).toBeInTheDocument();
    expect(screen.getByText(/1 likes/)).toBeInTheDocument();
  });

  it("truncates long post content", () => {
    const longPost = {
      _id: "3",
      title: "Long Post",
      content: "A".repeat(200),
      author: { username: "user3" },
      createdAt: "2024-01-03T00:00:00.000Z",
      views: 0,
      likes: [],
    };

    render(<PostList posts={[longPost]} />);

    const contentElement = screen.getByText(/A{150}\.\.\./);
    expect(contentElement).toBeInTheDocument();
  });

  it("calls onPostClick when a post is clicked", () => {
    const mockOnPostClick = jest.fn();
    render(<PostList posts={mockPosts} onPostClick={mockOnPostClick} />);

    const postCard = screen.getByText("First Post").closest(".post-card");
    fireEvent.click(postCard);

    expect(mockOnPostClick).toHaveBeenCalledWith("1");
  });

  it("handles missing author gracefully", () => {
    const postWithoutAuthor = [
      {
        _id: "4",
        title: "No Author Post",
        content: "Content",
        createdAt: "2024-01-04T00:00:00.000Z",
        views: 0,
        likes: [],
      },
    ];

    render(<PostList posts={postWithoutAuthor} />);

    expect(screen.getByText(/By Unknown/)).toBeInTheDocument();
  });

  it("handles null or undefined posts", () => {
    render(<PostList posts={null} />);
    expect(screen.getByText(/no posts found/i)).toBeInTheDocument();

    const { rerender } = render(<PostList />);
    expect(screen.getByText(/no posts found/i)).toBeInTheDocument();
  });
});
