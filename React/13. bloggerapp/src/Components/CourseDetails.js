import React from 'react';

// Technique 3: Logical && operator and ternary operator
function CourseDetails({ courses, showCourses }) {
  return (
    <div>
      <h2>Course Details</h2>
      {showCourses && courses.length > 0 ? (
        <ul>
          {courses.map((course) => (
            <li key={course.id}>{course.name} - {course.duration}</li>
          ))}
        </ul>
      ) : (
        <p>Courses are currently hidden or unavailable.</p>
      )}
    </div>
  );
}

export default CourseDetails;
