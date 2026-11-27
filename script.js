const app = document.getElementById("app");

function showHome() {
  app.innerHTML = `
    <h2>Welcome!</h2>
    <p>This is a Student SPA Application.</p>
  `;
}

function showAbout() {
  app.innerHTML = `
    <h2>About</h2>
    <p>This application uses SPA, AJAX and Fetch API.</p>
  `;
}

async function showStudents() {
  app.innerHTML = "<h2>Loading students...</h2>";

  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    if (!response.ok) {
      throw new Error("Request failed");
    }

    const students = await response.json();

    app.innerHTML = "<h2>Students List</h2>";

    students.forEach(student => {
      const card = document.createElement("div");
      card.className = "student";

      const name = document.createElement("h3");
      name.textContent = student.name;

      const email = document.createElement("p");
      email.textContent = "Email: " + student.email;

      card.append(name, email);
      app.appendChild(card);
    });
  } catch (error) {
    app.innerHTML = "<p>Error loading students!</p>";
  }
}

function router() {
  const page = location.hash;

  if (page === "#students") {
    showStudents();
  } else if (page === "#about") {
    showAbout();
  } else {
    showHome();
  }
}

window.addEventListener("hashchange", router);
router();                                   