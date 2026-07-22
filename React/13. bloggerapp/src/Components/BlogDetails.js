import React from 'react';

// Technique 2: Element variable
function BlogDetails({ blogs }) {
  let content;

  if (blogs.length > 0) {
    content = (
      <ul>
        {blogs.map((blog) => (
          <li key={blog.id}>{blog.title}</li>
        ))}
      </ul>
    );
  } else {
    content = <p>No blogs published yet.</p>;
  }

  return (
    <div>
      <h2>Blog Details</h2>
      {content}
    </div>
  );
}

export default BlogDetails;
