function updateResume() {
  document.getElementById("r-name").innerText =
    document.getElementById("name").value || "Your Name";
  document.getElementById("r-number").innerText =
    document.getElementById("number").value || "your number";
  document.getElementById("r-email").innerText =
    document.getElementById("email").value || "your email";
  document.getElementById("r-address").innerText =
    document.getElementById("address").value || "your address";
  document.getElementById("r-objective").innerText =
    document.getElementById("objective").value ||
    "Your career objective goes here...";
  document.getElementById("r-education").innerText =
    document.getElementById("education").value || "Your education details...";
  document.getElementById("r-experience").innerText =
    document.getElementById("experience").value || "Your experience details...";
  document.getElementById("r-languages").innerText =
    document.getElementById("languages").value || "English, Hindi...";
}

document.querySelectorAll("input, textarea").forEach((input) => {
  input.addEventListener("input", updateResume);
});

function addSkill() {
  const skill = document.getElementById("skill").value.trim();
  if (skill) {
    const li = document.createElement("li");
    li.textContent = skill;
    document.getElementById("r-skills").appendChild(li);
    document.getElementById("skill").value = "";
  }
}

function addProject() {
  const project = document.getElementById("project").value.trim();
  if (project) {
    const li = document.createElement("li");
    li.textContent = project;
    document.getElementById("r-projects").appendChild(li);
    document.getElementById("project").value = "";
  }
}

function downloadPDF() {
  window.print(); // simple print-to-pdf method
}
