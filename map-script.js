// map-script.js
// This file renders itinerary cards and map routes based on the selected demo profile.

const currentProfile = getCurrentProfile();
const routes = currentProfile.routes;

let map = L.map("map").setView(currentProfile.mapCenter, currentProfile.mapZoom);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(map);

let currentLayerGroup = L.layerGroup().addTo(map);
let currentRouteLine = null;

function renderPlanCardLabels() {
  const planTypes = ["efficient", "standard", "golden-hour"];

  planTypes.forEach(type => {
    const cardData = currentProfile.planCards[type];
    if (!cardData) return;

    const title = document.getElementById(`title-${type}`);
    const label = document.getElementById(`label-${type}`);
    const desc = document.getElementById(`desc-${type}`);

    if (title) title.innerText = cardData.title;
    if (label) label.innerText = cardData.label;
    if (desc) desc.innerText = cardData.description;
  });
}

function renderItineraries() {
  const planTypes = ["efficient", "standard", "golden-hour"];

  planTypes.forEach(type => {
    const container = document.getElementById(`list-${type}`);
    if (!container) return;

    container.innerHTML = routes[type].map(item => {
      if (item.type === "spot") {
        return `
          <div class="spot-card">
            <div class="spot-header">
              <span class="time-badge">${item.time}</span>
              <h4>${item.name}</h4>
            </div>
            <div class="spot-description" style="padding: 10px 0; color: #555; font-size: 0.9rem; line-height: 1.5;">
              ${item.detail}
            </div>
          </div>
        `;
      }

      return `
        <div class="travel-connector">
          <div class="warm-line"></div>
          <div class="travel-info">
            <i class="fas ${item.icon}"></i>
            <span>${item.text}</span>
          </div>
        </div>
      `;
    }).join("");
  });
}

function updateMap(type) {
  currentLayerGroup.clearLayers();

  if (currentRouteLine) {
    map.removeLayer(currentRouteLine);
  }

  const route = routes[type] || routes.efficient;
  const spots = route.filter(item => item.type === "spot");
  const coords = spots.map(spot => spot.coords);

  spots.forEach(spot => {
    L.marker(spot.coords)
      .addTo(currentLayerGroup)
      .bindPopup(`<b>${spot.name}</b><br>${spot.time}`);
  });

  if (coords.length > 0) {
    currentRouteLine = L.polyline(coords, {
      color: "#ff7043",
      weight: 5,
      dashArray: "10, 10",
      opacity: 0.8
    }).addTo(map);

    map.fitBounds(currentRouteLine.getBounds(), { padding: [30, 30] });
  }
}

function loadExtraSpotsFromFirstPage() {
  const savedData = localStorage.getItem("loreLens_selected_spots");
  if (!savedData) return;

  const selectedNames = JSON.parse(savedData);
  const allSpots = Object.values(routes)
    .flat()
    .filter(item => item.type === "spot");

  selectedNames.forEach(name => {
    const matchedSpot = allSpots.find(spot => spot.name === name);
    if (!matchedSpot) return;

    L.circleMarker(matchedSpot.coords, {
      radius: 12,
      fillColor: "#ff7043",
      color: "#fff",
      weight: 3,
      opacity: 1,
      fillOpacity: 0.9
    })
      .addTo(map)
      .bindPopup(`<b>${matchedSpot.name}</b><br>Your saved spot`);
  });
}

function startScrollWatch() {
  const planIds = ["card-efficient", "card-standard", "card-golden-hour"];
  const scrollContainer = document.querySelector(".gemini-scroll-container");

  if (!scrollContainer) return;

  const observerOptions = {
    root: scrollContainer,
    threshold: 0.6
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const planType = entry.target.id.replace("card-", "");
        updateMap(planType);
      }
    });
  }, observerOptions);

  planIds.forEach(id => {
    const target = document.getElementById(id);
    if (target) {
      observer.observe(target);
    }
  });
}

function toggleSidebarExpand() {
  console.log("Sidebar toggled");
}

function toggleMapExpand() {
  console.log("Map toggled");
}

function showTab(type) {
  updateMap(type);
  setTimeout(() => map.invalidateSize(), 200);
}

window.onload = () => {
  renderPlanCardLabels();
  renderItineraries();

  let startPlan = "efficient";
  const selectedData = localStorage.getItem("loreLens_selected_spots");

  if (selectedData) {
    const selectedNames = JSON.parse(selectedData);

    if (selectedNames.includes("Gion") || selectedNames.includes("祇園")) {
      startPlan = "standard";
    }

    if (selectedNames.includes("Riffelsee") || selectedNames.includes("Gornergrat")) {
      startPlan = "golden-hour";
    }
  }

  updateMap(startPlan);
  loadExtraSpotsFromFirstPage();
  startScrollWatch();
};