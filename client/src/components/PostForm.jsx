// src/components/PostForm.jsx - Post creation form component

import React, { useState } from "react";
import Button from "./Button";
import "./Form.css";

const PostForm = ({ onSubmit, isLoading = false, onCancel }) => {
  const [formData, setFormData] = useState({
    title: "",
    content: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.title || formData.title.trim().length === 0) {
      newErrors.title = "Title is required";
    } else if (formData.title.length > 100) {
      newErrors.title = "Title must be less than 100 characters";
    }

    if (!formData.content || formData.content.trim().length === 0) {
      newErrors.content = "Content is required";
    } else if (formData.content.length < 10) {
      newErrors.content = "Content must be at least 10 characters";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSubmit(formData);
    // Reset form after successful submit
    setFormData({ title: "", content: "" });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Create New Post</h2>

      <div className="form-group">
        <label htmlFor="title">Title</label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className={errors.title ? "error" : ""}
          disabled={isLoading}
          placeholder="Enter post title"
        />
        {errors.title && <span className="error-message">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          name="content"
          value={formData.content}
          onChange={handleChange}
          className={errors.content ? "error" : ""}
          disabled={isLoading}
          rows="5"
          placeholder="Write your post content here..."
        />
        {errors.content && (
          <span className="error-message">{errors.content}</span>
        )}
      </div>

      <div style={{ display: "flex", gap: "10px" }}>
        <Button type="submit" disabled={isLoading} variant="primary" size="lg">
          {isLoading ? "Creating..." : "Create Post"}
        </Button>
        {onCancel && (
          <Button
            type="button"
            onClick={onCancel}
            variant="secondary"
            size="lg"
          >
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
};

export default PostForm;
