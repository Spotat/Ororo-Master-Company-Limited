function redirectToPage(url) {
  window.location.href = url;
}

// Attach to all buttons with the class
document.querySelectorAll(".redirectBtn").forEach((button) => {
  button.addEventListener("click", function() {
    // You can set different targets using data attributes
    const targetUrl = this.getAttribute("data-url") || "./templates/contact.html";
    redirectToPage(targetUrl);
  });
});


// // Example Html data
// <button class="redirectBtn btn btn-primary" data-url="/portfolio.html">
//   Go to Portfolio
// </button>

// <button class="redirectBtn btn btn-primary" data-url="/contact.html">
//   Contact Us
// </button>
