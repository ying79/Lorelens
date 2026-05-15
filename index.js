// index.js
// This file handles the first page and chooses a demo profile based on the entered Instagram ID.

document.getElementById("load-btn").addEventListener("click", function () {
  const instaId = document.getElementById("insta-id").value.trim();

  if (!instaId) {
    alert("Instagram IDを入力してください。");
    return;
  }

  const profileKey = getProfileKeyFromInput(instaId);

  localStorage.setItem("user_insta_id", instaId);
  localStorage.setItem("loreLens_profile_key", profileKey);
  localStorage.removeItem("loreLens_selected_spots");

  const authContainer = document.getElementById("auth-container");
  const loadingOverlay = document.getElementById("loading-overlay");
  const statusText = document.getElementById("loading-status");

  authContainer.style.opacity = "0";
  loadingOverlay.style.display = "flex";

  setTimeout(() => {
    statusText.innerText = "動画と写真からスポットを特定中...";
  }, 1200);

  setTimeout(() => {
    if (profileKey === "outdoor_demo") {
      statusText.innerText = "自然・登山・絶景の傾向を分析中...";
    } else {
      statusText.innerText = "好みの傾向を分析中...";
    }
  }, 2400);

  setTimeout(() => {
    window.location.href = "analysis.html";
  }, 3500);
});