const form = document.getElementById("portfolioForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const college = document.getElementById("college").value;
    const department = document.getElementById("department").value;
    const year = document.getElementById("year").value;
    const about = document.getElementById("about").value;
    const skills = document.getElementById("skills").value;
    const projects = document.getElementById("projects").value;
    const email = document.getElementById("email").value;

    const result = document.getElementById("result");

    result.innerHTML = `
        <h1>${name}</h1>

        <h2>About Me</h2>
        <p>${about}</p>

        <h2>Education</h2>
        <p>College: ${college}</p>
        <p>Department: ${department}</p>
        <p>Year: ${year}</p>

        <h2>Technical Skills</h2>
        <p>${skills}</p>

        <h2>My Projects</h2>
        <p>${projects}</p>

        <h2>Contact</h2>
        <p>${email}</p>
    `;

    result.scrollIntoView({ behavior: "smooth" });

});