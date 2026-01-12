const btn = document.getElementById("btnProjects");
const projects = document.getElementById("projects");

btn.addEventListener("click", () => {
    projects.scrollIntoView({ behavior: "smooth" });
});
