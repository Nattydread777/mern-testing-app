// App.jsx - Main application component

import React, { useState } from "react";
import ErrorBoundary from "./components/ErrorBoundary";
import LoginForm from "./components/LoginForm";
import PostList from "./components/PostList";
import PostForm from "./components/PostForm";
import useAuth from "./hooks/useAuth";
import useFetch from "./hooks/useFetch";
import { getAllPosts, createPost } from "./utils/api";
import "./App.css";

function App() {
  const { user, isAuthenticated, login, register, logout } = useAuth();
  const [showPostForm, setShowPostForm] = useState(false);
  const [isCreatingPost, setIsCreatingPost] = useState(false);
  const {
    data: postsData,
    isLoading,
    refetch,
  } = useFetch(() => getAllPosts().then((res) => res.data), []);

  const handleLogin = async (credentials, isRegistering) => {
    console.log("Submit clicked:", { isRegistering, credentials });
    try {
      const result = isRegistering
        ? await register(credentials)
        : await login(credentials);
      console.log("Result:", result);
      if (result.success) {
        refetch();
      } else {
        console.error("Login/Register failed:", result.error);
        alert(result.error || "Authentication failed");
      }
    } catch (error) {
      console.error("Error during authentication:", error);
      alert("An error occurred. Please try again.");
    }
  };

  const handlePostClick = (postId) => {
    console.log("Post clicked:", postId);
  };

  const handleCreatePost = async (postData) => {
    try {
      setIsCreatingPost(true);
      await createPost(postData);
      setShowPostForm(false);
      refetch();
      alert("Post created successfully!");
    } catch (error) {
      console.error("Error creating post:", error);
      alert(error.response?.data?.message || "Failed to create post");
    } finally {
      setIsCreatingPost(false);
    }
  };

  return (
    <ErrorBoundary>
      <div className="app">
        <header className="app-header">
          <h1>MERN Testing App</h1>
          {isAuthenticated && (
            <div className="user-info">
              <span>Welcome, {user?.username}!</span>
              <button onClick={logout} className="logout-btn">
                Logout
              </button>
            </div>
          )}
        </header>

        <main className="app-main">
          {!isAuthenticated ? (
            <LoginForm onSubmit={handleLogin} />
          ) : (
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "20px",
                }}
              >
                <h2>Recent Posts</h2>
                <button
                  onClick={() => setShowPostForm(!showPostForm)}
                  className="logout-btn"
                  style={{
                    backgroundColor: showPostForm ? "#dc3545" : "#28a745",
                  }}
                >
                  {showPostForm ? "Cancel" : "Create Post"}
                </button>
              </div>

              {showPostForm && (
                <div style={{ marginBottom: "20px" }}>
                  <PostForm
                    onSubmit={handleCreatePost}
                    isLoading={isCreatingPost}
                    onCancel={() => setShowPostForm(false)}
                  />
                </div>
              )}

              <PostList
                posts={postsData?.data || []}
                onPostClick={handlePostClick}
                isLoading={isLoading}
              />
            </div>
          )}
        </main>
      </div>
    </ErrorBoundary>
  );
}

export default App;
