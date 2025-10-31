// Add Recommendation
function addRecommendation() {
  const name = document.getElementById("recName").value.trim();
  const message = document.getElementById("recMessage").value.trim();

  if (message === "") {
    alert("Please write a message before submitting.");
    return;
  }

  const container = document.querySelector(".recommendations-container");

  // New recommendation card
  const newCard = document.createElement("div");
  newCard.className = "recommendation-card";
 newCard.innerHTML = `<p>${message}</p>`;
  container.appendChild(newCard);

  // Clear inputs
  document.getElementById("recName").value = "";
  document.getElementById("recMessage").value = "";

  // Show popup
  showPopup(true);
}

// Show / hide popup
function showPopup(show) {
  const popup = document.getElementById("popup");

  if (show) {
    popup.style.display = "block";
    popup.classList.add("show");

    // ✅ Auto hide after 3 seconds
    setTimeout(() => {
      popup.classList.remove("show");
      popup.style.display = "none";
    }, 3000);
  } else {
    popup.classList.remove("show");
    popup.style.display = "none";
  }
}

// Close popup manually
function closePopup() {
  showPopup(false);
}

// Scroll to top (Home button)
const homeBtn = document.getElementById("homeBtn");
homeBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
