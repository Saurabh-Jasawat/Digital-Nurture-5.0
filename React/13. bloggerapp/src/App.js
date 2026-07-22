import React from 'react';
import BookDetails from './Components/BookDetails';
import BlogDetails from './Components/BlogDetails';
import CourseDetails from './Components/CourseDetails';

const books = [
  { id: 1, title: 'Clean Code', author: 'Robert C. Martin' },
  { id: 2, title: 'Eloquent JavaScript', author: 'Marijn Haverbeke' }
];

const blogs = [
  { id: 1, title: 'Getting Started with React' },
  { id: 2, title: 'Understanding Conditional Rendering' }
];

const courses = [
  { id: 1, name: 'React JS', duration: '4 weeks' },
  { id: 2, name: 'Node JS', duration: '3 weeks' }
];

function App() {
  return (
    <div>
      <h1>Blogger App</h1>
      <BookDetails books={books} />
      <BlogDetails blogs={blogs} />
      <CourseDetails courses={courses} showCourses={true} />
    </div>
  );
}

export default App;
