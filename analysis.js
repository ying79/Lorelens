// analysis.js
// This file renders the saved posts, preference analysis, and recommendations for the selected demo profile.

const currentProfile = getCurrentProfile();
const savedData = currentProfile.savedData;
const lensAnalysis = currentProfile.lensAnalysis;
const recommendations = currentProfile.recommendations;

function renderHeader() {
  const subtitle = document.querySelector(".section-header p");
  if (subtitle) {
    subtitle.innerText = currentProfile.analysisSubtitle;
  }
}

function renderUI() {
  const container = document.getElementById("regions-container");
  if (!container) return;

  container.innerHTML = "";

  savedData.forEach((data, index) => {
    const rankClass =
      index === 0 ? "rank-1" :
      index === 1 ? "rank-2" :
      index === 2 ? "rank-3" :
      "rank-other";

    const block = document.createElement("div");
    block.className = `region-block ${rankClass}`;

    block.innerHTML = `
      <div class="region-title" style="margin-top:20px; font-size:1.5rem; font-weight:bold;">
        ${data.region} <span style="font-size:0.9rem; color:#888;">(${data.count} items)</span>
      </div>

      <div class="spot-row" style="display:flex; gap:15px; overflow-x:auto; padding:20px 0;">
        ${data.images.map(img => `
          <div class="spot-card" style="min-width:200px; position:relative; background:#eee; border-radius:15px; overflow:hidden;">
            <img src="${img.url}" alt="${img.name}" style="width:100%; height:280px; object-fit:cover;">
            <div class="check-wrap" style="position:absolute; top:12px; right:12px;">
              <input type="checkbox" class="spot-check" data-name="${img.name}" style="width:22px; height:22px; cursor:pointer;">
            </div>
            <div class="spot-name" style="position:absolute; bottom:10px; left:12px; color:white; font-weight:bold; text-shadow: 0 2px 10px rgba(0,0,0,0.8);">
              ${img.name}
            </div>
          </div>
        `).join("")}
      </div>
    `;

    container.appendChild(block);
  });

  document.querySelectorAll(".spot-check").forEach(el => {
    el.addEventListener("change", updateButtonState);
  });
}

function renderAnalysis() {
  const container = document.getElementById("analysis-bars");
  if (!container) return;

  container.innerHTML = "";

  lensAnalysis.forEach((item, sectionIndex) => {
    const div = document.createElement("div");
    div.style.marginBottom = "35px";

    div.innerHTML = `
      <div style="display:flex; justify-content:space-between; font-weight:bold; margin-bottom:5px;">
        <span>${item.label}</span>
        <span style="color:#ff1472;">${item.value}</span>
      </div>

      <div style="background:#eee; height:8px; border-radius:4px; margin-bottom:12px;">
        <div style="width:${item.value}; background:#ff1472; height:100%; border-radius:4px;"></div>
      </div>

      <p style="font-size:0.8rem; color:#555; margin-bottom:10px;">${item.suggestion}</p>

      <div class="suggested-row" style="display:flex; gap:12px; overflow-x:auto; padding-bottom:10px; scrollbar-width:none;">
        ${item.images.map((url, imgIndex) => `
          <div class="suggest-card" style="position:relative; min-width:120px; flex-shrink:0;">
            <img src="${url}" style="width:120px; height:120px; object-fit:cover; border-radius:12px;">
            <div class="check-wrap" style="position:absolute; top:8px; right:8px;">
              <input type="checkbox" class="spot-check" data-name="AI-Suggest-${sectionIndex}-${imgIndex}" style="width:18px; height:18px; cursor:pointer; accent-color:#ff1472;">
            </div>
          </div>
        `).join("")}
      </div>
    `;

    container.appendChild(div);
  });

  document.querySelectorAll(".spot-check").forEach(el => {
    el.addEventListener("change", updateButtonState);
  });
}

function renderRecommendations() {
  const container = document.getElementById("recommendations-container");
  if (!container) return;

  container.innerHTML = recommendations.map(item => `
    <div class="recommend-card">
      <span class="rec-tag">${item.tag}</span>
      <h4>${item.title}</h4>
      <p>${item.text}</p>
    </div>
  `).join("");
}

function updateButtonState() {
  const checked = document.querySelectorAll(".spot-check:checked");
  const button = document.getElementById("nextButton");

  if (!button) return;

  button.innerText = checked.length > 0
    ? "Complete My Journey"
    : "Nothing Selected, Continue Anyway";

  button.style.background = checked.length > 0 ? "#ff1472" : "#111";
}

document.getElementById("nextButton").addEventListener("click", () => {
  const checked = document.querySelectorAll(".spot-check:checked");
  const selectedNames = Array.from(checked).map(cb => cb.getAttribute("data-name"));

  localStorage.setItem("loreLens_selected_spots", JSON.stringify(selectedNames));

  if (selectedNames.length > 0) {
    window.location.href = "plan.html";
  } else {
    window.location.href = "cutsomize.html";
  }
});

window.onload = () => {
  renderHeader();
  renderUI();
  renderAnalysis();
  renderRecommendations();
};