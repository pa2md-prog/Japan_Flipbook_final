const totalPages = 21; 
const flipbook = $("#flipbook");

// Load pages dynamically
for (let i = 1; i <= totalPages; i++) {
  const pageDiv = $("<div />").addClass("page");
  const img = $("<img />").attr("src", `assets/pages/page-${String(i).padStart(3,'0')}.jpg`);
  pageDiv.append(img);
  flipbook.append(pageDiv);
}

// Initialize Turn.js
flipbook.turn({
  width: window.innerWidth * 0.9,
  height: window.innerHeight * 0.9,
  autoCenter: true,
  gradients: true,
  acceleration: true,
  display: 'double', // spreads (two pages)
  when: {
    turning: function(event, page) {
      // Make first & last pages single
      if (page === 1 || page === totalPages) {
        flipbook.turn("display", "single");
      } else {
        flipbook.turn("display", "double");
      }
    }
  }
});

// Swipe support
let touchStartX = 0;

flipbook.on("touchstart", e => {
  touchStartX = e.originalEvent.touches[0].clientX;
});

flipbook.on("touchend", e => {
  const diff = e.originalEvent.changedTouches[0].clientX - touchStartX;
  if (diff < -50) {
    flipbook.turn("next");
  } else if (diff > 50) {
    flipbook.turn("previous");
  }
});
