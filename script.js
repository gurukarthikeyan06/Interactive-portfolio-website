// Typing Effect
const text = ["Web Developer", "Frontend Developer", "UI Designer"];
let i = 0, j = 0, currentText = "", isDeleting = false;

function type() {
  currentText = text[i];

  if (isDeleting) {
    document.getElementById("typing").innerHTML =
      currentText.substring(0, j--);
  } else {
    document.getElementById("typing").innerHTML =
      currentText.substring(0, j++);
  }

  if (!isDeleting && j === currentText.length) {
    isDeleting = true;
    setTimeout(type, 1000);
    return;
  }

  if (isDeleting && j === 0) {
    isDeleting = false;
    i = (i + 1) % text.length;
  }

  setTimeout(type, 100);
}

type();

// Project Filter
function filterProjects(category) {
  let projects = document.querySelectorAll(".project");

  projects.forEach(project => {
    if (category === "all" || project.classList.contains(category)) {
      project.style.display = "block";
    } else {
      project.style.display = "none";
    }
  });
}