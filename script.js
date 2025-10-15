const courses = [
  {
    id: 1,
    title: "HTML Basics",
    description: "Learn the structure of web pages with HTML.",
    completed: false
  },
  {
    id: 2,
    title: "CSS Styling",
    description: "Make your web pages beautiful using CSS.",
    completed: false
  },
  {
    id: 3,
    title: "JavaScript Fundamentals",
    description: "Add interactivity and logic to your web pages.",
    completed: false
  }
];

const coursesContainer = document.getElementById('courses');

function renderCourses() {
  coursesContainer.innerHTML = "";
  courses.forEach(course => {
    const card = document.createElement('div');
    card.className = 'course-card';
    card.innerHTML = `
      <h3>${course.title}</h3>
      <p>${course.description}</p>
      <p>Status: <strong>${course.completed ? "✅ Completed" : "⏳ In Progress"}</strong></p>
      <button onclick="toggleComplete(${course.id})">
        ${course.completed ? "Mark as Incomplete" : "Mark as Completed"}
      </button>
    `;
    coursesContainer.appendChild(card);
  });
}

function toggleComplete(id) {
  const course = courses.find(c => c.id === id);
  course.completed = !course.completed;
  renderCourses();
}

renderCourses();
