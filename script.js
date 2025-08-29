// Load data.json
fetch("data.json")
  .then(response => response.json())
  .then(data => {
    const circleContainer = document.getElementById("circleSkills");
    const cardContainer = document.getElementById("skillCards");

    // Personal Skills Circles
    data.personalSkills.forEach(skill => {
      const col = document.createElement("div");
      col.className = "col-6 col-md-3";
      col.innerHTML = `<div class="skill-circle">${skill}</div>`;
      circleContainer.appendChild(col);
    });

    // Technical Skills Cards
    data.technicalSkills.forEach(skill => {
      const col = document.createElement("div");
      col.className = "col-md-4";

      col.innerHTML = `
        <div class="card skill-card shadow-sm h-100">
          <div class="card-body">
            <h5 class="card-title">${skill.name}</h5>
            <p class="card-text short-text">${skill.description.substring(0, 80)}...</p>
            <div class="extra-content d-none">
              <p>${skill.description}</p>
              <pre><code class="language-javascript">${skill.snippet}</code></pre>
            </div>
          </div>
        </div>
      `;

      // Expand/Collapse on click
      const card = col.querySelector(".skill-card");
      card.addEventListener("click", () => {
        const extra = card.querySelector(".extra-content");
        const shortText = card.querySelector(".short-text");
        card.classList.toggle("expanded");
        if (extra.classList.contains("d-none")) {
          extra.classList.remove("d-none");
          shortText.classList.add("d-none");
        } else {
          extra.classList.add("d-none");
          shortText.classList.remove("d-none");
        }
        Prism.highlightAll(); // re-highlight after showing code
      });

      cardContainer.appendChild(col);
    });
  })
  .catch(err => console.error("Error loading data:", err));

  document.addEventListener("DOMContentLoaded", () => {
  const jsDemoBtn = document.querySelector("#jsDemo");
  if (jsDemoBtn) {
    jsDemoBtn.addEventListener("click", () => {
      alert("Hello! You clicked the button. this is a JavaScript demo ");
    });
  }
});
