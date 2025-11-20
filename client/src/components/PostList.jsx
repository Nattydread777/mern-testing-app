// src/components/PostList.jsx - Post list component

import React from "react";
import "./PostList.css";

const PostList = ({ posts, onPostClick, isLoading = false }) => {
  if (isLoading) {
    return <div className="loading">Loading posts...</div>;
  }

  if (!posts || posts.length === 0) {
    return <div className="no-posts">No posts found</div>;
  }

  return (
    <div className="post-list">
      {posts.map((post) => (
        <div
          key={post._id}
          className="post-card"
          onClick={() => onPostClick && onPostClick(post._id)}
        >
          <h3 className="post-title">{post.title}</h3>
          <p className="post-content">
            {post.content.substring(0, 150)}
            {post.content.length > 150 && "..."}
          </p>
          <div className="post-meta">
            <span className="post-author">
              By {post.author?.username || "Unknown"}
            </span>
            <span className="post-date">
              {new Date(post.createdAt).toLocaleDateString()}
            </span>
          </div>
          <div className="post-stats">
            <span>👁️ {post.views || 0} views</span>
            <span>❤️ {post.likes?.length || 0} likes</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PostList;
